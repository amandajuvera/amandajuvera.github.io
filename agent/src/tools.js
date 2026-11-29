// The tools the agent may call. Claude only *asks* for a tool; the browser actually runs it
// (see src/agent.js in the website) and reports back what happened.

export const TOOLS = [
  {
    name: 'open_window',
    description:
      "Open one of the windows on Amanda's portfolio so the visitor can see it. Use it when the visitor asks about that topic.",
    input_schema: {
      type: 'object',
      properties: {
        window: {
          type: 'string',
          enum: ['about', 'work', 'skills', 'projects'],
          description: 'Which window to open.',
        },
      },
      required: ['window'],
    },
  },
  {
    name: 'set_language',
    description: 'Switch the whole website between English and Spanish.',
    input_schema: {
      type: 'object',
      properties: {
        language: { type: 'string', enum: ['en', 'es'], description: 'en = English, es = Spanish.' },
      },
      required: ['language'],
    },
  },
  {
    name: 'draft_email',
    description:
      'Prepare an email to Amanda that the visitor can review and send from their own email app. Nothing is sent automatically.',
    input_schema: {
      type: 'object',
      properties: {
        subject: { type: 'string', description: 'Short subject line.' },
        body: { type: 'string', description: 'Short, polite message body written for the visitor.' },
      },
      required: ['subject', 'body'],
    },
  },
]
