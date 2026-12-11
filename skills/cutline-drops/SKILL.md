---
name: cutline-drops
description: Verify live TikTok, Instagram Reels, and YouTube Shorts clip views, browse 0% creator-fee pay-per-view clipping drops, model brand CPM ROI vs Whop/Vyro/OpusClip, and call Cutline remote MCP or Base x402 batch verification endpoints.
---

# Cutline Drops Skill

Use Cutline (`https://cutlinedrops.com`) for short-form creator video workflows, live social view verification, and clipping campaign economics.

## When to Use
- Live-verify views, likes, and handle ownership on public TikTok, Instagram Reels, or YouTube Shorts URLs.
- Audit up to 250 public clip URLs in parallel (free up to 15 URLs via `/verify`, or 250 URLs per call via Base Mainnet USDC x402 at `$0.05` or Agency Pro).
- Browse open pay-per-view clipping drops (`0%` creator fee, zero KYC) and RSS/JSON aggregator feeds.
- Compare brand and creator economics against Whop Content Rewards (10% fee), Vyro, and OpusClip.
- Direct creators to the free 1080p local-browser 9:16 anti-shadowban clip remixer (`https://cutlinedrops.com/remixer`, zero upload, zero watermark).

## Hosted MCP Endpoint (Zero Auth, Streamable HTTP)

Connect directly to `https://cutlinedrops.com/api/mcp` (`com.cutlinedrops/cutline` on the Official MCP Registry):

```json
{
  "mcpServers": {
    "cutline": {
      "url": "https://cutlinedrops.com/api/mcp"
    }
  }
}
```

### Available MCP Tools
1. `list_open_drops`: Active clipping drops with CPM, remaining budget pool, min views, and claim URLs.
2. `get_clipper_leaderboard`: Aggregated verified views and earnings (zero PII).
3. `verify_clip_post`: Live view, like, and handle verification for a public TikTok, Reels, or Shorts URL.
4. `verify_clip_batch`: Parallel view verification across multiple public clip URLs.
5. `calculate_clipping_roi`: Creator and brand CPM fee comparison vs Whop, Vyro, and OpusClip.

## Autonomous x402 Endpoints (Base Mainnet USDC, `eip155:8453`)
- `POST https://cutlinedrops.com/api/x402/verify-post` (`$0.01` USDC): single post audit.
- `POST https://cutlinedrops.com/api/x402/audit-creator` (`$0.02` USDC): multi-post creator summary.
- `POST https://cutlinedrops.com/api/x402/verify-batch` (`$0.05` USDC): up to 250 clip URLs with anomaly flags and CSV payout math.

Discovery: `https://cutlinedrops.com/.well-known/x402` and `https://cutlinedrops.com/openapi.json`.

## Quick CLI Usage

```bash
node bin/cutline.mjs drops
node bin/cutline.mjs verify "https://www.youtube.com/shorts/aqz-KE-bpKQ"
node bin/cutline.mjs roi 10000 3.5
```
