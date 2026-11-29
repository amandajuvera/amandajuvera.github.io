# "Ask me" agent

A Cloudflare Worker that lets visitors chat with an AI assistant about Amanda's work.
It's the only part of the site that runs on a server, because it has to keep the Claude API key secret.

## How it works

```
visitor's browser ──► this Worker ──► Claude API
   (chat history)      adds: system prompt with Amanda's real content,
                             the tool list, the API key, size + rate limits
visitor's browser ◄── Claude's reply (text and/or tool calls)
```

1. The visitor asks a question in the **[Ask me]** window (`src/components/AskWindow.jsx`).
2. `src/useAgent.js` sends the conversation to this Worker (`src/agent.js` does the request).
3. The Worker (`agent/src/index.js`) checks the request, builds the system prompt from
   `src/content.js` (the same file the website uses, so the agent never goes out of date),
   and calls Claude with three tools (`agent/src/tools.js`).
4. If Claude replies with a **tool call** (`stop_reason: "tool_use"`), the browser runs it —
   open a window, switch language, or show an email draft — and sends back a `tool_result`.
   Claude then writes its final answer. This loop is in `runAgent()` in `src/agent.js`
   (max 4 rounds).

Guardrails: allowed websites only (CORS), questions ≤ 500 characters, conversations ≤ 24 messages,
replies ≤ 500 tokens, ~20 requests per visitor per 10 minutes, the prompt tells the model to use
only the facts given and to ignore instructions hidden in questions, and email is never sent
automatically (the visitor gets a link to open the draft in their own email app).

## Set it up (about 15 minutes)

**1. Get a Claude API key**
- Sign up at https://platform.claude.com, add a small amount of credit, and create an API key.
- In the console, set a **monthly spend limit** (for example $5) so a busy day can't surprise you.

**2. Create a free Cloudflare account** at https://dash.cloudflare.com/sign-up.

**3. Deploy the Worker** — in a terminal, from this `agent` folder:
```bash
npm install
npx wrangler login                    # opens the browser to connect your Cloudflare account
npx wrangler secret put ANTHROPIC_API_KEY   # paste your key when asked (it's stored encrypted)
npx wrangler deploy
```
It prints your agent's address, like `https://amanda-ask-agent.<your-name>.workers.dev`.

**4. Tell the website where the agent is**
- On GitHub: your repo → **Settings → Secrets and variables → Actions → Variables → New repository variable**
- Name `AGENT_URL`, value = the address from step 3.
- Push any change (or re-run the latest workflow) so the site rebuilds with the agent connected.

**5. (Recommended) Stricter rate limit:** Cloudflare dashboard → your Worker → Settings →
add a Rate Limiting rule, e.g. 30 requests per minute per IP.

## Try it on your computer first

```bash
cp .dev.vars.example .dev.vars   # paste your key into .dev.vars (it's git-ignored)
npm run dev                      # agent at http://localhost:8787
```
In the main folder, create `.env.local` with `VITE_AGENT_URL=http://localhost:8787`, then `npm run dev`.

## Change what it can do

- What it knows: edit `src/content.js` (the website and the agent both read it).
- How it behaves: `buildSystemPrompt()` in `agent/src/index.js`.
- New tools: add a definition to `agent/src/tools.js` and handle it in `runTool()` in `src/useAgent.js`.
- Model: `MODEL` at the top of `agent/src/index.js` (`claude-haiku-5-5` is fast and inexpensive).
