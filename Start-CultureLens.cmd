@echo off
setlocal
title CultureLens - Local Trip Planner

echo Stop the old Next.js server with Ctrl+C in its terminal first.
where node >nul 2>nul || (echo Node.js is required. & pause & exit /b 1)
where git >nul 2>nul || (echo Git is required. & pause & exit /b 1)
set "project=%~dp0"
if exist "%~dp0src\services\gemini.service.ts" goto launch
set "project="
for /f "usebackq delims=" %%F in (`powershell.exe -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $dlg=New-Object System.Windows.Forms.FolderBrowserDialog; $dlg.Description='Select CultureLens project folder'; if($dlg.ShowDialog() -eq 'OK'){$dlg.SelectedPath}"`) do set "project=%%F"
if not defined project exit /b 1
:launch
pushd "%project%" || exit /b 1
node "%~dp0CultureLens-Setup.cjs"
popd
pause
