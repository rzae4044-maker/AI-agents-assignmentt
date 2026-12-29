# AI usage

I used Claude for this exercise, in two places: a separate chat and Claude Code (Claude Sonnet 5.6).

## What Claude did in the separate chat

- Wrote the main prompt (see [PROMPTS.md](PROMPTS.md)) and the "never expose" sentence, based on the lesson slides.
- Guided me through the steps.
- Suggested the idea for the agent.

## What Claude Code did

- Cloned the repo and worked in the `L09` folder.
- Downloaded `cloudflared.exe` from the latest release and checked its SHA-256.
- Checked git, Python and Node, and wrote `.gitignore`.
- Wrote the code: the Worker, the site, `hello.html` and the diagram.
- Chose the three dishes, which one has nuts, the Hebrew wording, and the three tools listed on the site. It filled in my field as statistics.
- Deployed the Worker and the site with wrangler and tested the live addresses.
- Started the local server and the tunnel, and later closed them.
- Renamed my screenshots and wrote this file, the README section and the prompt log.
- Wrote the "How it works", "Analysis" and "Insights" sections in the README.
- Committed and pushed to GitHub.

## What I did

- Ran the prompts and approved the steps, including the Cloudflare login in the browser.
- Tested the site on my phone.
- Took the five screenshots and put them in `screens`.

## Note

The `npx` error in the README comes from the description in the main prompt. Claude Code used `npx.cmd` from the start, so it did not reproduce the error.
