// Fills the starter prompt into already-open, already-logged-in chat tabs via CDP.
// Usage: node cdp-sync/inject-context.mjs [--port 9334] [--dry-run]
// Never types passwords, never submits login forms. If a tab is on a login page it is skipped.
// It fills the composer but does NOT press send - you review and send.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const port = Number(args[args.indexOf('--port') + 1]) || 9334;
const dryRun = args.includes('--dry-run');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pack = readFileSync(join(root, 'SYNC_CONTEXT.md'), 'utf8');
const starter = (pack.match(/## 7\.[\s\S]*?```text\n([\s\S]*?)```/) || [])[1] || 'See SYNC_CONTEXT.md section 7.';
const prompt = starter.trim() + '\n\n--- SYNC_CONTEXT.md follows ---\n' + pack;

const targets = [
  { match: 'muse.ai', label: 'Meta Muse' },
  { match: 'gemini.google.com', label: 'Gemini' },
  { match: 'chatgpt.com', label: 'ChatGPT' },
  { match: 'facebook.com', label: 'Facebook' },
];

async function cdpEval(webSocketDebuggerUrl, expression) {
  const ws = new WebSocket(webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  const id = 1;
  const result = await new Promise((res, rej) => {
    ws.onmessage = (m) => { const j = JSON.parse(m.data); if (j.id === id) res(j); };
    ws.onerror = rej;
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true } }));
    setTimeout(() => rej(new Error('CDP evaluate timeout')), 15000);
  });
  ws.close();
  if (result.result?.exceptionDetails) throw new Error(JSON.stringify(result.result.exceptionDetails).slice(0, 500));
  return result.result?.result?.value;
}

const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).catch(() => null);
if (!list) { console.error(`No CDP at http://127.0.0.1:${port} - run: powershell -File cdp-sync/start-cdp.ps1`); process.exit(1); }
const pages = list.filter((t) => t.type === 'page' && t.webSocketDebuggerUrl);
console.log(`CDP ${port}: ${pages.length} page(s): ${pages.map((p) => p.url).join(' | ') || '(none)'}`);
if (dryRun) { console.log(`[dry-run] prompt is ${prompt.length} chars; starter ${starter.length} chars. No tabs touched.`); process.exit(0); }

let filled = 0;
for (const t of targets) {
  const page = pages.find((p) => p.url.includes(t.match));
  if (!page) { console.log(`SKIP ${t.label}: no tab for ${t.match} - open it in the CDP Chrome window first`); continue; }
  const expr = `(() => {
    const url = location.href;
    if (/login|signin|checkpoint|auth/i.test(url)) return 'LOGIN_PAGE';
    const el = document.querySelector('textarea, div[contenteditable="true"], [role="textbox"]');
    if (!el) return 'NO_COMPOSER';
    el.focus();
    const text = ${JSON.stringify(prompt)};
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
      const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')?.set;
      setter ? setter.call(el, text) : el.value = text;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      document.execCommand('selectAll', false, null);
      document.execCommand('insertText', false, text);
    }
    return 'FILLED:' + (el.value ? el.value.length : el.innerText.length);
  })()`;
  try {
    const out = await cdpEval(page.webSocketDebuggerUrl, expr);
    console.log(`${t.label}: ${out}  (not sent - review in the tab, then press Send yourself)`);
    if (typeof out === 'string' && out.startsWith('FILLED')) filled++;
  } catch (e) { console.log(`${t.label}: ERROR ${e.message}`); }
}
console.log(`Done: ${filled}/${targets.length} composer(s) filled. If NO_COMPOSER, paste SYNC_CONTEXT.md manually - site markup changes often.`);
