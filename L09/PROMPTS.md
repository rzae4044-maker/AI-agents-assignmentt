# Prompt log

## 20:02

````text
My GitHub repo is REPO_URL (private and empty). I am on Windows, using PowerShell, working alone on a class exercise in this folder. Do all the steps in order. Keep files that already exist and only fix or add what is missing. Pause only where I say STOP, or if you are blocked.

Handle all setup yourself. In PowerShell use npx.cmd, not npx, because npx is blocked by the execution policy. Do not change the execution policy.

1. PROMPT LOG: Create PROMPTS.md. Save this full prompt in it, and every later prompt I send, each with the real current hour (HH:mm) and no date.
2. SETUP: If cloudflared.exe is missing, download cloudflared-windows-amd64.exe from the latest release at https://github.com/cloudflare/cloudflared/releases, save it here as cloudflared.exe and check its SHA-256 against the release page. Check git, python and node. Make sure .gitignore has: cloudflared.exe, .env, *.log, node_modules/, .wrangler/. Then run npx.cmd wrangler login. I will approve it in the browser.
3. WORKER: Create worker/worker.js, a Cloudflare Worker (export default { fetch }) that plays a restaurant chef. It knows 3 dishes (Hebrew names) and which contain nuts. ?dish=1 returns JSON: dish name, nuts true/false, one-line answer in Hebrew. An unknown dish returns a short Hebrew error. Add the header Access-Control-Allow-Origin: *. Deploy it with wrangler as chef-kitchen and test the live address.
4. SITE: Create site/index.html, a Hebrew right-to-left page titled with the Hebrew for "My agent". Show my nickname Rzae, my field statistics, what my future agent will do (take a data file and a research question, suggest the right statistical test, explain the result simply) and 3 tools it needs. Add a menu with the same 3 dishes, each with a button labelled with the Hebrew for "Does it contain nuts?" that fetches the live Worker and shows the answer next to the dish. All CSS inside the file, no external libraries. Deploy only the site folder with wrangler as agent-card-rzae and test it.
5. DIAGRAM: Create diagram.md, a Mermaid diagram: phone -> site -> Worker -> back.
6. TUNNEL: Create local/hello.html saying "You are now inside my laptop" with the current time from JavaScript. Serve only the local folder with python on 127.0.0.1:8080, then run .\cloudflared.exe tunnel --url http://127.0.0.1:8080, both in the background. Create a screens folder. Give me the site address, the Worker address with ?dish=1, and the tunnel address ending in /hello.html.
STOP. I will take 4 screenshots: site on phone, Worker answer, button working, tunnel page on phone. Wait until I say "done".
7. Close the tunnel and the python server. STOP. I will refresh the tunnel page, take screenshot 5, and put all 5 in screens. Wait until I say "done".
8. README: Look at the screenshots and give them clear names. Update the existing README.md and keep its useful content (create one if there is none). Include: site address, Worker address, a Tunnel section (the address and when I got it), one real error I hit and how it was fixed (npx was blocked by the PowerShell execution policy, and npx.cmd fixed it), what I would never expose and why, and the screenshots. Ask me for the "never expose" sentence. Create ai-usage.md saying honestly what you did and what I did.
9. GITHUB: Do not use gh, I push with normal git. Check there are no secrets and no cloudflared.exe in the repo. Show me the file list, then run git init if needed (branch main), commit, set my repo as origin, push to main, and show me git status and the last commit.
My GitHub repo is https://github.com/rzae4044-maker/AI-agents-assignmentt.git. It may already contain my earlier work and a README. Find my existing local copy under my user folder, or clone it into ~\AI-Course if there is none. Pull the latest version first. Put everything for this exercise in a new folder called L09 inside that repo, and work there. In the repo's existing README.md, keep everything and add an L09 section. Never delete or change my earlier work, never run git init inside the repo, and never force push. These rules win over anything below. I am on Windows, using PowerShell, working alone on a class exercise. Do all the steps in order. Keep files that already exist and only fix or add what is missing. Pause only where I say STOP, or if you are blocked.
````

## 20:12

````text
done
````

## 20:17

````text
done. My sentence: I would never expose my webcam, because a stranger could watch me at home.
````

## 20:22

````text
In README.md, replace the "What I would never expose" sentence with: "I would never expose the folder with my personal files and saved passwords, because anyone with the link could copy them and get into my accounts, even after I close the tunnel."
In L09/ai-usage.md, correct this: the main prompt and the "never expose" sentence were written by Claude in a separate chat, based on the lesson slides. That chat also guided me through the steps and suggested the idea for the agent. I ran the prompts, approved the steps, tested the site on my phone and took the screenshots. Add this message to PROMPTS.md with the current hour, then commit and push.
````

## 10:09

````text
In README.md, add three short sections to the L09 part, in simple English: "How it works" (site, Worker, JSON, CORS, tunnel), "Analysis" (hosting vs tunnel: address, availability, security, based on what happened in this exercise) and "Insights" (what this exercise shows). Use only facts from this repo and do not invent experiences. Update ai-usage.md to say you wrote these sections, add this prompt to PROMPTS.md with the current hour, then show me the text before you commit and push.
````
