'use strict';
const fs = require('node:fs');
const {execFileSync,spawn} = require('node:child_process');
const path = require('node:path');
const readline = require('node:readline');
const {Writable}=require('node:stream');
const branch='fix/gemini-trip-planner';
const service='src/services/gemini.service.ts';
function git(...args){return execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim()}
function update(data,key){
  if(!/^[A-Za-z0-9._-]{20,300}$/.test(key)) throw Error('Paste only the new key from Google AI Studio.');
  const nl=data.includes('\r\n')?'\r\n':'\n';
  const bom=data.startsWith('\ufeff')?'\ufeff':'';
  const lines=data.slice(bom.length).split(/\r?\n/);
  const hits=[];
  lines.forEach((line,i)=>{if(/^\s*(?:export\s+)?GEMINI_API_KEY\s*=/.test(line))hits.push(i)});
  if(hits.length>1) throw Error('Duplicate GEMINI_API_KEY entries. Keep just one and retry.');
  const entry='GEMINI_API_KEY='+key;
  if(hits.length) {
    if(!/^\s*(?:export\s+)?GEMINI_API_KEY\s*=\s*(?:"[^"]*"|'[^']*'|[^"']*)\s*(?:#.*)?$/.test(lines[hits[0]]))throw Error('Check multiline GEMINI_API_KEY entry.');
    lines[hits[0]]=entry;
  } else {
    if(lines.at(-1)==='')lines.pop();
    lines.push(entry,'');
  }
  return bom+lines.join(nl);
}
async function run(){
  if(!fs.existsSync('package.json')||!fs.existsSync(service)||!fs.existsSync('src/app/api/ai/trip-planner/route.ts'))throw Error('Run this from the CultureLens project root in VS Code.');
  if(!process.stdin.isTTY)throw Error('Run from an interactive terminal.');
  
  if(!git('check-ignore','--','.env.local'))throw Error('Check that .env.local is ignored by Git.');
  if(!fs.readFileSync(service,'utf8').includes('gemini-3.5-flash-lite')){
    if(!/[:/]Sanjay10tech\/sanjay-shukla-H2S-IND(?:\.git)?$/i.test(git('remote','get-url','origin')))throw Error('Check the CultureLens origin URL.');
    if(git('status','--porcelain','--untracked-files=no'))throw Error('Save your tracked edits before switching to the fix branch. No changes made.');
    console.log('Switching to the CultureLens fix branch. Main will stay unchanged.');
    git('fetch','origin','refs/heads/'+branch+':refs/remotes/origin/'+branch);
    git('switch',branch);
  }
  if(!fs.readFileSync(service,'utf8').includes('gemini-3.5-flash-lite'))throw Error('Please check your local fix branch.');
  if(!fs.existsSync('node_modules/next/package.json')) {
    console.log('Installing dependencies...');
    execFileSync('cmd.exe',['/d','/c','npm ci --no-fund --no-audit'],{stdio:'inherit'});
  }
  const env=path.resolve('.env.local');
  const stat=fs.lstatSync(env,{throwIfNoEntry:false});
  if(stat&&(!stat.isFile()||stat.nlink!==1))throw Error('Expected a regular .env.local file.');
  const old=stat?fs.readFileSync(env,'utf8'):'';
  const rl=readline.createInterface({input:process.stdin,output:new Writable({write(chunk,enc,done){done()}}),terminal:true,historySize:0});
  process.stdout.write('Paste your NEW Gemini API key here (hidden), then press Enter: ');
  rl.on('SIGINT',()=>process.exit(1));
  const key=await new Promise(resolve=>rl.question('',resolve));
  rl.close();console.log();
  const updated=update(old,key.trim());
  const tmp=env+'.'+process.pid+'.tmp';
  fs.writeFileSync(tmp,updated,{flag:'wx',mode:0o600});
  try{fs.renameSync(tmp,env)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
  console.log('Saved .env.local. Starting CultureLens at http://127.0.0.1:3000/explore/trip-planner');
  const child=spawn(process.execPath,['node_modules/next/dist/bin/next','dev','-H','127.0.0.1','-p','3000'],{stdio:'inherit',env:{...process.env,GEMINI_API_KEY:key.trim()}});
  child.on('error',()=>console.error('Unable to start Next.js. Run npm run dev.'));
  child.on('exit',code=>{process.exitCode=code||0});
  for(let i=0;i<45;i++){
    await new Promise(resolve=>setTimeout(resolve,1000));
    if(child.exitCode!==null||child.signalCode!==null)return;
    try{
      const ready=await fetch('http://127.0.0.1:3000/explore/trip-planner',{redirect:'error',signal:AbortSignal.timeout(12000)});
      if(!ready.ok)break;
      if(process.platform==='win32')spawn('explorer.exe',['http://127.0.0.1:3000/explore/trip-planner'],{stdio:'ignore'});
    }catch{continue}
    try{
      const result=await fetch('http://127.0.0.1:3000/api/ai/trip-planner',{
        method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',
        body:JSON.stringify({destination:'Indore',duration:'2 days',budget:'budget',interests:'food and heritage'}),
        signal:AbortSignal.timeout(90000)
      });
      const body=await result.json();
      if(result.ok&&typeof body.result==='string'&&body.result.trim())console.log('Trip Planner test passed. Open http://127.0.0.1:3000/explore/trip-planner');
      else console.log('Trip Planner test failed. Check the Gemini message above. HTTP',result.status);
    }catch{console.log('Could not verify the trip. Try it in your browser.')}
    return;
  }
  console.log('Server readiness check failed. Check the terminal output.');

}
module.exports={update};
if(require.main===module)run().catch(e=>{console.error(e.code||e.status?'Setup stopped. Check Git access, branch and file permissions.':e.message);process.exitCode=1});
