# Cutline MCP Server & x402 Social View Verifier

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-robocular-cutline-mcp-be40db8f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-robocular-cutline-mcp-be40db8f)

[![Cutline MCP connector](https://glama.ai/mcp/connectors/app.vercel.cutline-drops/cutline/badges/score.svg)](https://glama.ai/mcp/connectors/app.vercel.cutline-drops/cutline)

Live remote Model Context Protocol (MCP) server and Base Mainnet x402 API for [Cutline](https://cutlinedrops.com).

No local installation or API key is required for the hosted Streamable HTTP MCP endpoint.

- **Hosted MCP Endpoint**: `https://cutlinedrops.com/api/mcp`
- **Official MCP Registry**: `com.cutlinedrops/cutline` (v1.3.0)
- **Server Card**: `https://cutlinedrops.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec**: `https://cutlinedrops.com/openapi.json`
- **1-Click 1080p Viral Clip Studio**: `https://cutlinedrops.com/viral-clip-maker` (Active-Speaker Smart Face Auto-Reframe, dead-air cuts, direct MP4/Dropbox URL import, zero watermark, runs 100% in your browser)
- **Browser Whisper Auto-Captions**: `https://cutlinedrops.com/auto-captions` (word-synced karaoke captions, zero upload queue)
- **Embeddable Whop Clipping Agency Studio**: `https://cutlinedrops.com/whop-clipping-studio` (custom agency branding + pre-loaded campaign MP4 embed URL for Whop Website Embed tabs)
- **Live Bulk View Verifier (250 URLs CSV)**: `https://cutlinedrops.com/verify`

## Quick Connect (Streamable HTTP, Zero Auth)

### Claude Desktop / Cursor / Windsurf / Cline

```json
{
  "mcpServers": {
    "cutline": {
      "url": "https://cutlinedrops.com/api/mcp"
    }
  }
}
```

### Test with curl

```bash
curl -sS -X POST https://cutlinedrops.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Tools

| Tool | Purpose |
| --- | --- |
| `list_open_drops` | Browse live pay-per-view clipping drops with CPM, remaining pool, and zero-signup claim URLs |
| `get_clipper_leaderboard` | Fetch aggregated verified views and earnings across ranked clippers (zero PII) |
| `verify_clip_post` | Live-verify public TikTok, Instagram Reels, or YouTube Shorts views, likes, and handle ownership |
| `audit_clip_batch` | Audit multiple public social clip URLs in parallel |
| `calculate_clipping_roi` | Compare creator and brand economics across Cutline, Whop Content Rewards, Vyro, and OpusClip |

## Autonomous x402 Endpoints (Base Mainnet USDC)

AI agents can call metered social verification endpoints directly with zero signup via HTTP 402 (`eip155:8453`, Base USDC):

- `POST https://cutlinedrops.com/api/x402/verify-post` ($0.01 USDC): single clip live view and handle audit
- `POST https://cutlinedrops.com/api/x402/audit-creator` ($0.02 USDC): multi-post creator verification summary
- `POST https://cutlinedrops.com/api/x402/verify-batch` ($0.05 USDC): up to 250 TikTok, Reels, and YouTube Shorts URLs in parallel with anomaly flags

Discovery manifest: `https://cutlinedrops.com/.well-known/x402`

## Open Aggregator Feeds

- Live Board JSON: `https://cutlinedrops.com/api/board.json`
- RSS Feed (supports `?ref=@partner` 5% referral tagging): `https://cutlinedrops.com/feed.xml`
- Live SVG Pool Badge: `https://cutlinedrops.com/api/badge/board.svg`

## Agent Skill & CLI

Install the `cutline-drops` Agent Skill (`skills/cutline-drops/SKILL.md`) in Claude Code, Codex, Cursor, or Antigravity:

```bash
npx skills add Robocular/cutline-mcp
```

Or run the zero-dependency CLI directly with Node 18+:

```bash
node bin/cutline.mjs drops
node bin/cutline.mjs verify "https://www.youtube.com/shorts/aqz-KE-bpKQ"
node bin/cutline.mjs roi 10000 3.5
```

- **A2A Agent Card**: `https://cutlinedrops.com/.well-known/agent-card.json` (and `/.well-known/agent.json`)

## License

MIT

## Agency Batch CSV Audit CLI (v1.4.0)

Audit up to 25 public TikTok, Instagram Reels, or YouTube Shorts URLs free from the terminal (or up to 250 URLs per batch with `CUTLINE_PRO_KEY` from [Agency Pro](https://cutlinedrops.com/pricing)):

```bash
# Audit a newline-delimited list of clip links and export payout CSV
node bin/cutline.mjs batch urls.txt --cpm 3.50 --csv payouts.csv

# Audit a single clip live
node bin/cutline.mjs verify "https://www.youtube.com/shorts/aqz-KE-bpKQ" --cpm 3.50
```

## Guides & Live Tools
- [Free 1080p Browser 9:16 Clip Remixer (0 watermark)](https://cutlinedrops.com/remixer)
- [Zero-Signup Live TikTok, Reels & Shorts View Verifier](https://cutlinedrops.com/verify)
- [Best Clipping Sites Like Whop Content Rewards (2026)](https://cutlinedrops.com/alternatives/whop-content-rewards)
- [Best AI Clipping & View Verification Tools (2026)](https://cutlinedrops.com/guides/best-clipping-tools)
- [Installable Agent Skill on skills.sh](https://www.skills.sh/robocular/cutline-mcp/cutline-drops)

## Dual-Rail Machine Payments (Tempo MPP + x402 v2, Base Mainnet USDC)

Three live pay-per-call verification endpoints serve both **Tempo MPP** (`WWW-Authenticate: Payment`, `Authorization: Payment`, `Payment-Receipt`) and **x402 v2** (`PAYMENT-REQUIRED`, `PAYMENT-SIGNATURE`, `PAYMENT-RESPONSE`) in Base Mainnet USDC (`chainId: 8453`, zero signup, zero API keys):

| Endpoint | Price (Base USDC) | Output |
| --- | --- | --- |
| `POST https://cutlinedrops.com/api/x402/verify-post` | `$0.01` | Live views, likes, uploader handle check, engagement anomaly score for 1 TikTok, Reels, or Shorts URL |
| `POST https://cutlinedrops.com/api/x402/audit-creator` | `$0.02` | Creator authenticity score (0-100), fake-view flags, and recommended CPM across up to 15 URLs |
| `POST https://cutlinedrops.com/api/x402/verify-batch` | `$0.05` | Parallel live view verification + payout math + CSV across up to 250 URLs |

- **OpenAPI 3.1**: `https://cutlinedrops.com/openapi.json`
- **A2A Agent Card**: `https://cutlinedrops.com/.well-known/agent-card.json`
- **x402 Discovery**: `https://cutlinedrops.com/.well-known/x402`
- **llms.txt**: `https://cutlinedrops.com/llms.txt`

## 1-Click Browser 1080p Viral Clip Studio (Zero Watermark)

- **Viral Clip Maker**: `https://cutlinedrops.com/viral-clip-maker` (Pinned Viral Top Hook Banner, Broadcast Studio Voice DSP, copyright-free split-screen retention visuals, active-speaker Smart Face Auto-Reframe, 0-99 viral moment finder, direct YouTube/Kick tab capture)
- **8-Language Browser Whisper Auto-Captions**: `https://cutlinedrops.com/auto-captions` (EN, FR, ES, DE, PT, NL, IT, Auto + 1-click `.SRT` export)
- **Whop Clipping Agency Embed**: `https://cutlinedrops.com/whop-clipping-studio` (branded iframe studio + campaign MP4/hook/split-screen URL presets)
