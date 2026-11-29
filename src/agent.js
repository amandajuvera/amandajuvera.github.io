// Talks to the "Ask me" agent (the Cloudflare Worker in /agent).
// The address comes from VITE_AGENT_URL (set in .env.local or in the GitHub Actions build).

const AGENT_URL = import.meta.env.VITE_AGENT_URL

// The [Ask me] button only appears once an agent address is set.
export const AGENT_ENABLED = Boolean(AGENT_URL)

export class AgentError extends Error {
  constructor(kind) {
    super(kind)
    this.kind = kind // 'offline' | 'limit' | 'error'
  }
}

// One round trip: send the conversation so far, get Claude's next reply.
export async function callAgent(messages, lang) {
  if (!AGENT_URL) throw new AgentError('offline')
  let res
  try {
    res = await fetch(AGENT_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages, lang }),
    })
  } catch {
    throw new AgentError('error')
  }
  if (res.status === 429) throw new AgentError('limit')
  if (!res.ok) throw new AgentError('error')
  return res.json() // { content: [...blocks], stop_reason }
}

// The agent loop: keep calling Claude while it asks for tools, running each tool in the page.
//   history  – the API-format conversation (mutated in place)
//   runTool  – (name, input) => string result to report back to Claude
//   onText   – called with each piece of text Claude says
// Stops after MAX_STEPS rounds so a confused model can't loop forever.
const MAX_STEPS = 4

export async function runAgent({ history, lang, runTool, onText }) {
  for (let step = 0; step < MAX_STEPS; step++) {
    const reply = await callAgent(history, lang)
    history.push({ role: 'assistant', content: reply.content })

    for (const block of reply.content) {
      if (block.type === 'text' && block.text.trim()) onText(block.text.trim())
    }

    const toolCalls = reply.content.filter((b) => b.type === 'tool_use')
    if (reply.stop_reason !== 'tool_use' || toolCalls.length === 0) return

    // Run every requested tool and send the results back in one message.
    history.push({
      role: 'user',
      content: toolCalls.map((call) => ({
        type: 'tool_result',
        tool_use_id: call.id,
        content: runTool(call.name, call.input || {}),
      })),
    })
  }
}
