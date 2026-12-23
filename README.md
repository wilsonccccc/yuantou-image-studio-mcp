# 🎨 Yuantou Image Studio MCP Server (`yuantou-image-studio-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-yitanwang60-bot-yuantou-image-studio-mcp-04efc1a2/badge.svg)](https://www.tensorblock.co/mcp/servers/github-yitanwang60-bot-yuantou-image-studio-mcp-04efc1a2)

> **Zero-dependency MCP server** to generate & edit commercial 1K/2K images directly inside **Claude Code, Cursor, Windsurf, Cline, and OpenCode** — using **Nano Banana Pro 2K, GPT Image 2.6, Doubao Seedream 5.5, and Flux 3** on a **pay-per-image basis from `$0.18`/image** (no monthly subscription required, automatic `$0` refund on failure).

🌐 **Browser Web Studio (No Code Needed)**: https://yuantouapi.com/studio (Global mirror: https://apiyuantou.com/studio)  
🔑 **API Gateway (Claude / Codex / Gemini + Studio)**: https://yuantouapi.com (`$0.20` free signup credit + daily check-in)  
✅ **Independent Verification**: [Howtok 100/100 Verified](https://howtok.net/station/yuantouapi-com) · [Live Status](https://status.yuantouapi.com)

---

## Live Pay-Per-Image Models

| Model ID | Price / Image | Speed | Reference-Image Edit | Best For |
| :--- | :---: | :---: | :---: | :--- |
| `nano-banana2-1k` | **`$0.18`** (¥0.18) | ~12s | ✅ Yes | Fast generation & free first image with `$0.20` signup bonus |
| `nano-banana-pro-1k` | **`$0.28`** (¥0.28) | ~10s | ✅ Yes | E-commerce product background swap & photo editing |
| `nano-banana-pro-2k` | **`$0.39`** (¥0.39) | ~19s | ✅ Yes | 2K Ultra-HD product detail shots & print assets |
| `doubao-seedream-5-5` | **`$0.45`** (¥0.45) | ~23s | — | Crisp Chinese posters, Xiaohongshu covers & illustrations |
| `gpt-image-2.6-sunburst-1k` | **`$0.68`** (¥0.68) | ~25s | — | OpenAI flagship layout & accurate text rendering |
| `flux-3-image` | **`$1.88`** (¥1.88) | ~28s | — | Commercial photorealism & cinematic lighting |

---

## Quick Setup (30 Seconds)

1. Sign up free at https://yuantouapi.com/sign-up (instant **`$0.20`** credit — enough to test your first `nano-banana2-1k` image immediately!).
2. Create an API key under group **`studio`** at https://yuantouapi.com/keys.
3. Clone and register in **Claude Code**, **Cursor**, or **Cline**:

```bash
git clone https://github.com/yitanwang60-bot/yuantou-image-studio-mcp.git
```

### Claude Code (`~/.claude.json` or `.mcp.json`)

```json
{
  "mcpServers": {
    "yuantou-image-studio": {
      "command": "node",
      "args": ["/path/to/yuantou-image-studio-mcp/index.mjs"],
      "env": {
        "YUANTOU_API_KEY": "sk-your-studio-key",
        "YUANTOU_BASE_URL": "https://yuantouapi.com"
      }
    }
  }
}
```

### Cursor / Windsurf / Cline
Add the exact same JSON snippet under **Settings → MCP Servers**, then ask your AI agent:
> *"Generate a 3:4 minimalist product photo of a matte black wireless headphone on sunlit travertine stone using `nano-banana-pro-1k`."*

---

## Payments & Ecosystem (No Foreign Credit Card Required)
- **Top-up from ¥1 (~$0.14)** via **Alipay** or **0%-fee USDT** (BEP20 / Polygon / TRC20): https://aisourceshop.com/item/1000001
- **Need ChatGPT Plus/Pro, Claude Pro/KYC, or Gemini Ultra?** 24/7 auto-delivery at https://aisourceshop.com
- **Codex CLI & Claude Code API Guides**: https://yuantouapi.com/guides

## License
MIT
