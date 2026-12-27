# Run CultureLens on Windows

Use a Git clone of the fix branch with Node.js 22 or 24, npm and Git installed. Stop any development server already running on port 3000.

1. Double-click **Start-CultureLens.cmd** in the repository root. It runs the Node setup script and installs dependencies with npm ci if Next.js is missing.
2. Paste a fresh Gemini API key at the hidden terminal prompt and press Enter. Use [Google AI Studio](https://aistudio.google.com/apikey) to replace any key previously shared in a chat. The script updates GEMINI_API_KEY in the Git-ignored .env.local file. Other settings are preserved.
3. Keep the terminal open. The launcher starts Next.js on the loopback interface and opens the [Trip Planner](http://127.0.0.1:3000/explore/trip-planner). It sends one sample Indore itinerary request to test generation. This uses Gemini quota.
4. Press Ctrl+C to stop. For later runs, use `npm run dev -- -H 127.0.0.1` in the project directory to reuse the saved key without repeating setup.

The launcher changes local settings only. Do not commit environment files. If generation fails, check the terminal for key access, model availability and quota messages. The optional GEMINI_MODEL environment variable overrides the default model.
