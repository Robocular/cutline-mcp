#!/usr/bin/env node
/**
 * Zero-dependency CLI for Cutline Drops remote MCP & public API (https://cutlinedrops.com).
 * Usage:
 *   node bin/cutline.mjs drops
 *   node bin/cutline.mjs verify <tiktok|reels|shorts-url>
 *   node bin/cutline.mjs roi <budgetUsd> <cpmUsd>
 *   node bin/cutline.mjs mcp-tools
 */
const BASE = process.env.CUTLINE_BASE_URL || "https://cutlinedrops.com";
const [cmd, ...args] = process.argv.slice(2);

async function mcpCall(method, params = {}) {
  const res = await fetch(`${BASE}/api/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  return res.json();
}

async function main() {
  if (!cmd || cmd === "help" || cmd === "--help") {
    console.log("Cutline CLI (https://cutlinedrops.com)\nCommands: drops | verify <url> | roi <budget> <cpm> | mcp-tools");
    return;
  }
  if (cmd === "drops") {
    const data = await fetch(`${BASE}/api/board.json`).then((r) => r.json());
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  if (cmd === "verify") {
    const url = args[0];
    if (!url) throw new Error("Provide a public TikTok, Instagram Reels, or YouTube Shorts URL.");
    const data = await mcpCall("tools/call", { name: "verify_clip_post", arguments: { url } });
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  if (cmd === "roi") {
    const budgetUsd = Number(args[0] || 5000);
    const cpmUsd = Number(args[1] || 3.5);
    const data = await mcpCall("tools/call", { name: "calculate_clipping_roi", arguments: { budgetUsd, cpmUsd } });
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  if (cmd === "mcp-tools") {
    console.log(JSON.stringify(await mcpCall("tools/list"), null, 2));
    return;
  }
  throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
