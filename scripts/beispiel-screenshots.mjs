// Vorschaubilder der Beispiel-Landingpages für /chatgpt-ads neu erzeugen.
// Dev-Server muss auf localhost:3200 laufen. Aufruf:
//   node scripts/beispiel-screenshots.mjs public/bilder/beispiele/chatgpt-ads 1 2 3
// Banner und Fragen-Kicker werden ausgeblendet – die Teaser-Karte zeigt die Frage selbst.
// Danach den Bild-Cache leeren (lokal .next/dev/cache/images), sonst liefert der
// Bildoptimierer die alten Bilder.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [ziel, ...nummern] = process.argv.slice(2)
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const profil = mkdtempSync(join(tmpdir(), 'lp-shot-'))
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${profil}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
const warte = (ms) => new Promise((r) => setTimeout(r, ms))
let tabs
for (let i = 0; i < 40; i++) { try { tabs = await (await fetch('http://127.0.0.1:9333/json')).json(); break } catch { await warte(250) } }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0; const offen = new Map()
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && offen.has(m.id)) { offen.get(m.id)(m); offen.delete(m.id) } })
const cmd = (method, params = {}) => new Promise((r) => { const n = ++id; offen.set(n, r); ws.send(JSON.stringify({ id: n, method, params })) })
await cmd('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })
for (const n of nummern) {
  await cmd('Page.navigate', { url: `http://localhost:3200/chatgpt-ads-beispiel-${n}` })
  await warte(4000)
  await cmd('Runtime.evaluate', { expression: "const s=document.createElement('style');s.textContent='.lp-banner,.lp-chip,nextjs-portal{display:none!important}*{animation:none!important;transition:none!important}';document.head.appendChild(s);window.scrollTo(0,0)" })
  await warte(800)
  const r = await cmd('Page.captureScreenshot', { format: 'png' })
  writeFileSync(join(ziel, `lp-${n}.png`), Buffer.from(r.result.data, 'base64'))
  console.log('ok', n)
}
ws.close(); proc.kill()
