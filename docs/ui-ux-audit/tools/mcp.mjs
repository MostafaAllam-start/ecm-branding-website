// Minimal stdio client for @playwright/mcp (JSON-RPC, newline-delimited), as Claude Code
// itself talks to it. Audit tooling only: it reads the running site and never edits it.
import { spawn } from "node:child_process";

export async function openBrowser({ outputDir, headless = true } = {}) {
  const args = ["/c", "npx", "-y", "@playwright/mcp@latest", "--isolated", "--browser", "chrome"];
  if (headless) args.push("--headless");
  if (outputDir) args.push("--output-dir", outputDir);
  const child = spawn("cmd", args, { stdio: ["pipe", "pipe", "pipe"] });

  let buf = "";
  let id = 0;
  const pending = new Map();
  child.stdout.on("data", (c) => {
    buf += c;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line) continue;
      try {
        const m = JSON.parse(line);
        if (m.id != null && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      } catch { /* not JSON-RPC */ }
    }
  });
  child.stderr.on("data", () => {});

  const rpc = (method, params, timeout = 120000) => new Promise((res, rej) => {
    const myId = ++id;
    const t = setTimeout(() => rej(new Error(`timeout: ${method}`)), timeout);
    pending.set(myId, (m) => { clearTimeout(t); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: myId, method, params }) + "\n");
  });

  await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "ecm-ux-audit", version: "1.0.0" } });
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized", params: {} }) + "\n");

  const text = (r) => (r.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
  const call = async (name, args = {}) => {
    const r = await rpc("tools/call", { name, arguments: args }, 300000);
    const t = text(r);
    if (r.isError) throw new Error(`${name}: ${t.slice(0, 800)}`);
    return t;
  };

  return {
    rpc,
    call,
    /** Run a Playwright snippet: `async (page) => { ... }`; returns the tool's text output. */
    run: (code) => call("browser_run_code_unsafe", { code }),
    async close() {
      try { await call("browser_close"); } catch { /* already closed */ }
      child.stdin.end();
      await new Promise((r) => setTimeout(r, 800));
      spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"]);
    },
  };
}
