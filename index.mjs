#!/usr/bin/env node
/**
 * Yuantou Image Studio MCP Server (Zero dependencies, Node 18+)
 * Generates & edits 1K/2K commercial images directly from Claude Code, Cursor, Cline, or any MCP client.
 * Models: nano-banana2-1k ($0.18), nano-banana-pro-1k ($0.28), nano-banana-pro-2k ($0.39),
 *         doubao-seedream-5-5 ($0.45), gpt-image-2.6-sunburst-1k ($0.68), flux-3-image ($1.88)
 * Web Studio: https://yuantouapi.com/studio | API Gateway: https://yuantouapi.com
 */
import readline from 'node:readline'

const BASE_URL = (process.env.YUANTOU_BASE_URL || 'https://yuantouapi.com').replace(/\/+$/, '')
const API_KEY = process.env.YUANTOU_API_KEY || ''

const MODELS = {
  'nano-banana2-1k': { price: '$0.18', mode: 'aspect', ref: true, desc: 'Fast 1K generation & editing (~12s)' },
  'nano-banana-pro-1k': { price: '$0.28', mode: 'aspect', ref: true, desc: 'Pro 1K e-commerce & background swap (~10s)' },
  'nano-banana-pro-2k': { price: '$0.39', mode: 'aspect', ref: true, desc: '2K Ultra-HD generation & editing (~19s)' },
  'doubao-seedream-5-5': { price: '$0.45', mode: 'aspect', ref: false, desc: 'Seedream 5.5 — crisp CJK typography & posters' },
  'gpt-image-2.6-sunburst-1k': { price: '$0.68', mode: 'openai', ref: false, desc: 'OpenAI GPT Image 2.6 flagship layout & text' },
  'flux-3-image': { price: '$1.88', mode: 'aspect', ref: false, desc: 'Flux 3 Pro photorealistic commercial photography' },
}

const OPENAI_SIZE = { '1:1': '1024x1024', '3:4': '1024x1536', '9:16': '1024x1536', '4:3': '1536x1024', '16:9': '1536x1024' }

const TOOLS = [
  {
    name: 'list_image_models',
    description: 'List available pay-per-image AI models, per-image prices ($0.18-$1.88), and reference-image editing support on Yuantou AI Studio.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'generate_image',
    description: 'Generate or edit an image using Nano Banana Pro (1K/2K), GPT Image 2.6, Doubao Seedream 5.5, or Flux 3 via Yuantou API (group: studio). Automatic 0 charge on upstream failure.',
    inputSchema: {
      type: 'object',
      required: ['prompt'],
      properties: {
        prompt: { type: 'string', description: 'Detailed image description (English or Chinese).' },
        model: {
          type: 'string',
          enum: Object.keys(MODELS),
          default: 'nano-banana2-1k',
          description: 'Model ID. Default: nano-banana2-1k ($0.18/image).',
        },
        aspect_ratio: {
          type: 'string',
          enum: ['1:1', '3:4', '4:3', '16:9', '9:16'],
          default: '1:1',
          description: 'Aspect ratio of the generated image.',
        },
        reference_image_url: {
          type: 'string',
          description: 'Optional HTTPS URL or data URI of a reference photo for background swap / editing (supported on nano-banana models).',
        },
      },
    },
  },
]

function writeMsg(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n')
}

async function handleToolCall(name, args = {}) {
  if (name === 'list_image_models') {
    const lines = Object.entries(MODELS).map(
      ([id, m]) => `- ${id}: ${m.price}/image | ref_edit=${m.ref ? 'yes' : 'no'} | ${m.desc}`,
    )
    return {
      content: [{ type: 'text', text: `Yuantou AI Studio Models (https://yuantouapi.com/studio):\n${lines.join('\n')}\n\nNote: Create an API key under group "studio" at ${BASE_URL}/keys ($0.20 free signup credit).` }],
    }
  }
  if (name === 'generate_image') {
    if (!API_KEY) {
      return {
        isError: true,
        content: [{ type: 'text', text: `Missing YUANTOU_API_KEY. Register free ($0.20 credit) at ${BASE_URL}/sign-up, create a token in group "studio" at ${BASE_URL}/keys, and set YUANTOU_API_KEY.` }],
      }
    }
    const modelId = MODELS[args.model] ? args.model : 'nano-banana2-1k'
    const meta = MODELS[modelId]
    const ratio = OPENAI_SIZE[args.aspect_ratio] ? args.aspect_ratio : '1:1'
    const payload = {
      model: modelId,
      prompt: String(args.prompt || '').trim(),
      size: meta.mode === 'openai' ? OPENAI_SIZE[ratio] : ratio,
    }
    if (meta.mode === 'openai') payload.quality = 'medium'
    if (args.reference_image_url && meta.ref) payload.images = [String(args.reference_image_url)]

    const res = await fetch(`${BASE_URL}/v1/images/generations`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(100000),
    })
    const txt = await res.text()
    let data
    try { data = JSON.parse(txt) } catch { data = null }
    if (!res.ok) {
      return { isError: true, content: [{ type: 'text', text: `Generation failed (HTTP ${res.status}, $0 charged): ${data?.error?.message || txt.slice(0, 300)}` }] }
    }
    const url = data?.data?.[0]?.url || '(base64 returned)'
    return {
      content: [{ type: 'text', text: `Generated with ${modelId} (${meta.price}, ${ratio}):\nImage URL: ${url}\nWeb Studio: ${BASE_URL}/studio` }],
    }
  }
  return { isError: true, content: [{ type: 'text', text: `Unknown tool: ${name}` }] }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
rl.on('line', async (line) => {
  if (!line.trim()) return
  let msg
  try { msg = JSON.parse(line) } catch { return }
  const { id, method, params } = msg
  if (method === 'initialize') {
    return writeMsg({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'yuantou-image-studio-mcp', version: '1.0.0' },
      },
    })
  }
  if (method === 'notifications/initialized') return
  if (method === 'tools/list') return writeMsg({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
  if (method === 'tools/call') {
    try {
      const result = await handleToolCall(params?.name, params?.arguments)
      return writeMsg({ jsonrpc: '2.0', id, result })
    } catch (err) {
      return writeMsg({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: String(err?.message || err) }] } })
    }
  }
  if (id !== undefined) {
    writeMsg({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } })
  }
})
