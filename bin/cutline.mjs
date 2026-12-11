#!/usr/bin/env node
/**
 * Zero-dependency CLI for Cutline Drops remote MCP & public API (https://cutlinedrops.com).
 * Usage:
 *   node bin/cutline.mjs drops
 *   node bin/cutline.mjs verify <tiktok|reels|shorts-url> [--cpm 3.5]
 *   node bin/cutline.mjs batch <urls.txt|url1,url2,...> [--cpm 3.5] [--csv out.csv]
 *   node bin/cutline.mjs roi <budgetUsd> <cpmUsd>
 *   node bin/cutline.mjs mcp-tools
 *
 * Set CUTLINE_PRO_KEY (from https://cutlinedrops.com/pricing) to audit up to 250 URLs per batch.
 */
import fs from "node:fs";

const BASE = (process.env.CUTLINE_BASE_URL || "https://cutlinedrops.com").replace(/\/+$/, "");
const PRO_KEY = (process.env.CUTLINE_PRO_KEY || "").trim();
const [cmd, ...args] = process.argv.slice(2);

function getFlag(name, fallback = null) {
  const idx = args.indexOf(name);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return fallback;
}

async function mcpCall(method, params = {}) {
  const res = await fetch(`${BASE}/api/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const text = await res.text();
  if (text.includes("data:")) {
    const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
    if (dataLine) return JSON.parse(dataLine.slice(5).trim());
  }
  return JSON.parse(text);
}

async function main() {
  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
    console.log(
      "Cutline CLI v1.4.0 (https://cutlinedrops.com)\n" +
      "Commands:\n" +
      "  drops                                     List live 0%-creator-fee clipping drops\n" +
      "  verify <url> [--cpm 3.5]                  Live TikTok, Reels, or Shorts view & engagement audit\n" +
      "  batch <urls.txt|u1,u2> [--cpm 3.5] [--csv file.csv]  Batch audit (25 free, 250 with CUTLINE_PRO_KEY)\n" +
      "  roi <budgetUsd> <cpmUsd>                  Compare Whop 10% vs Cutline fees & projected views\n" +
      "  mcp-tools                                 Inspect live Streamable HTTP MCP tool manifest\n"
    );
    return;
  }

  if (cmd === "mcp-tools") {
    const out = await mcpCall("tools/list");
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  if (cmd === "drops") {
    const res = await fetch(`${BASE}/api/board.json`);
    console.log(JSON.stringify(await res.json(), null, 2));
    return;
  }

  if (cmd === "verify") {
    const url = args[0];
    if (!url) throw new Error("Usage: cutline verify <public-tiktok-reels-or-shorts-url> [--cpm 3.5]");
    const cpm = getFlag("--cpm");
    const body = { url };
    if (cpm !== null) body.cpmUsd = Number(cpm);
    const res = await fetch(`${BASE}/api/verify-post`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  if (cmd === "batch") {
    const src = args[0];
    if (!src) throw new Error("Usage: cutline batch <urls.txt|url1,url2> [--cpm 3.5] [--csv out.csv]");
    let urls = [];
    if (fs.existsSync(src)) {
      urls = fs.readFileSync(src, "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s.startsWith("http"));
    } else {
      urls = src.split(",").map((s) => s.trim()).filter((s) => s.startsWith("http"));
    }
    if (urls.length === 0) throw new Error("No valid http(s) URLs provided.");
    const cpm = Number(getFlag("--cpm", "3.5"));
    const csvPath = getFlag("--csv");
    const headers = { "Content-Type": "application/json" };
    if (PRO_KEY) headers["x-cutline-pro-key"] = PRO_KEY;
    const res = await fetch(`${BASE}/api/verify-batch`, {
      method: "POST",
      headers,
      body: JSON.stringify({ urls, cpmUsd: cpm }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(JSON.stringify(data, null, 2));
      process.exit(1);
    }
    if (csvPath && typeof data.csv === "string") {
      fs.writeFileSync(csvPath, data.csv, "utf8");
      console.error(`Wrote CSV audit (${urls.length} URLs) to ${csvPath}`);
    }
    console.log(JSON.stringify(data.summary ? { summary: data.summary, items: data.items } : data, null, 2));
    return;
  }

  if (cmd === "roi") {
    const budgetUsd = Number(args[0] || 5000);
    const cpmUsd = Number(args[1] || 3.5);
    const out = await mcpCall("tools/call", {
      name: "calculate_clipping_roi",
      arguments: { budgetUsd, cpmUsd },
    });
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  throw new Error(`Unknown command: ${cmd}. Run --help for usage.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
