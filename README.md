# AI-agents-assignmentt

## L09: Worker, site and tunnel

A class exercise. All the files are in the [L09](L09) folder.

- **Site:** https://agent-card-rzae.rzae4044.workers.dev
- **Worker:** https://chef-kitchen.rzae4044.workers.dev/?dish=1
- **Diagram:** [L09/diagram.md](L09/diagram.md)
- **Prompt log:** [L09/PROMPTS.md](L09/PROMPTS.md)
- **AI usage:** [L09/ai-usage.md](L09/ai-usage.md)

The Worker plays a restaurant chef. `?dish=1`, `2` or `3` returns the dish name, whether it contains nuts and a one-line answer in Hebrew. Any other value returns a short Hebrew error.

### Tunnel

- **Address:** https://lifetime-set-count-replied.trycloudflare.com/hello.html
- **When I got it:** 20:05
- It was a temporary tunnel to a page served from my laptop (only the `L09/local` folder). It is now closed, so the address no longer works.

### An error I hit

`npx` was blocked by the PowerShell execution policy. Using `npx.cmd` instead fixed it, without changing the policy.

### What I would never expose

I would never expose the folder with my personal files and saved passwords, because anyone with the link could copy them and get into my accounts, even after I close the tunnel.

### How it works

- **Site:** one Hebrew page with a menu of three dishes. It is deployed on Cloudflare.
- **Worker:** a small program on Cloudflare that plays the chef. When you tap a button, the page sends it the dish number, for example `?dish=1`.
- **JSON:** the Worker answers with JSON, a simple text format with names and values: the dish name, `nuts` (true or false) and one line in Hebrew. The page shows that line next to the dish.
- **CORS:** the site and the Worker have different addresses. A browser lets a page read an answer from another address only if that address allows it. The Worker allows it with the header `Access-Control-Allow-Origin: *`, which means any website may read its answers.
- **Tunnel:** `cloudflared` gave a public address that led to a small Python server on my laptop. The server served only the `L09/local` folder.

### Analysis: hosting vs tunnel

| | Hosting (site and Worker) | Tunnel |
|---|---|---|
| Where the files run | on Cloudflare | on my laptop |
| Address | chosen names that end in `workers.dev` | random-looking words that end in `trycloudflare.com` |
| Availability | does not use a server on my laptop | works only while the server and the tunnel are running; after I closed it, the same address showed error 1033 |
| Security | only what was deployed is public: the site folder and the Worker code's answers | opens a way from the internet into my laptop, so it matters which folder is served |

In this exercise, hosting fits the site and the Worker, which should stay reachable. The tunnel fits a short test of a page that is still on the laptop.

### Insights

- A page and its data can be in two places: the site shows the menu, and the Worker gives the answers.
- A public address does not mean the files are online somewhere else. With the tunnel, they were still on my laptop.
- Closing the tunnel stops new visits, but it cannot take back what someone already copied.
- The Worker's answers are open to everyone, so it should hold only information that is safe to share.

### Screenshots

**1. The site on my phone**

<img src="L09/screens/1-site-on-phone.jpg" alt="The site on a phone" width="300">

**2. The Worker's answer**

<img src="L09/screens/2-worker-answer.jpg" alt="The JSON answer from the Worker" width="300">

**3. The buttons working**

<img src="L09/screens/3-button-answers.jpg" alt="The menu with the answers next to each dish" width="300">

**4. The tunnel page on my phone**

<img src="L09/screens/4-tunnel-page.jpg" alt="The page served from my laptop, with the time" width="300">

**5. The same address after closing the tunnel**

<img src="L09/screens/5-tunnel-closed.jpg" alt="Cloudflare error 1033: the tunnel is closed" width="300">
