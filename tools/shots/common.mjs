import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import texts from './texts.mjs';
import { labels } from './labels.mjs';

/// Alle Angaben kommen aus Umgebungsvariablen, siehe README.md.
export const env = (name, otherwise) => process.env[name] ?? otherwise ?? (() => { throw new Error(`${name} fehlt`); })();
export const CANTARA = env('CANTARA');
export const OUT = env('OUT', join(import.meta.dirname, '../../assets/img/shots'));
const { chromium } = createRequire(join(CANTARA, 'package.json'))('playwright');

const SIZE = { width: 1380, height: 780 };

export async function start(language) {
  const t = texts[language];
  // Die Schaltflächen des Browsers selbst richten sich nach LANGUAGE.
  const browser = await chromium.launch({ channel: 'chromium', env: { ...process.env, LANGUAGE: t.locale.replace('-', '_') } });
  const context = (more) => browser.newContext({ viewport: SIZE, deviceScaleFactor: 1.5, locale: t.locale, colorScheme: 'light', serviceWorkers: 'block', ...more });
  return { browser, context, t, l: labels(CANTARA, language), language };
}

/// Rote Rahmen mit Nummern. Ein Eintrag ist eine Stelle der Seite oder eine
/// Liste, um die ein gemeinsamer Rahmen liegt.
async function mark(page, places) {
  const boxes = [];
  for (const place of places) {
    const all = [];
    for (const one of [place].flat()) {
      await one.waitFor({ timeout: 8000 });
      all.push(await one.boundingBox());
    }
    const x = Math.min(...all.map((b) => b.x)), y = Math.min(...all.map((b) => b.y));
    boxes.push({ x, y, r: Math.max(...all.map((b) => b.x + b.width)), b: Math.max(...all.map((b) => b.y + b.height)) });
  }
  await page.evaluate((boxes) => {
    const layer = document.createElement('div');
    layer.id = 'shot-marks';
    layer.dir = 'ltr';
    layer.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none';
    boxes.forEach(({ x, y, r, b }, index) => {
      const [left, top] = [Math.max(x - 4, 2), Math.max(y - 4, 2)];
      const [right, bottom] = [Math.min(r + 4, innerWidth - 2), Math.min(b + 4, innerHeight - 2)];
      const frame = document.createElement('div');
      frame.style.cssText = `position:absolute;box-sizing:border-box;left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;border:3px solid #dc1f26;border-radius:6px`;
      const number = document.createElement('div');
      number.textContent = index + 1;
      const [nx, ny] = [Math.min(Math.max(left - 10, 1), innerWidth - 24), Math.max(top - 12, 1)];
      number.style.cssText = `position:absolute;left:${nx}px;top:${ny}px;width:22px;height:22px;border-radius:50%;background:#dc1f26;color:#fff;font:700 13px/22px Inter,sans-serif;text-align:center`;
      layer.append(frame, number);
    });
    // In einem offenen Dialog liegt alles andere darunter.
    (document.querySelector('dialog[open]') ?? document.body).append(layer);
  }, boxes);
}

/// Nimmt ein Bild auf. `marks` sind die nummerierten Stellen.
export async function shoot(session, page, name, marks = [], options = {}) {
  await page.evaluate(() => document.activeElement?.blur?.());
  await page.mouse.move(690, 2);
  await page.waitForTimeout(500);
  await mark(page, marks);
  const folder = join(OUT, session.language);
  mkdirSync(folder, { recursive: true });
  const [png, webp] = [join(folder, `${name}.png`), join(folder, `${name}.webp`)];
  await page.screenshot({ path: png, ...options });
  await page.evaluate(() => document.getElementById('shot-marks')?.remove());
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-c:v', 'libwebp', '-quality', '82', webp]);
  rmSync(png);
  console.log(session.language, name, statSync(webp).size);
}

/// Führt die Schritte nacheinander aus und meldet am Ende, was nicht ging.
export async function steps(session, list, page) {
  const only = process.env.ONLY?.split(',');
  let failed = 0;
  for (const [name, step] of Object.entries(list)) {
    if (only && !only.includes(name) && !name.startsWith('_')) continue;
    try {
      await step();
    } catch (error) {
      failed += 1;
      console.error(`FEHLER ${session.language} ${name}: ${error.message.split('\n').slice(0, 4).join(' | ')}`);
      if (process.env.DEBUG) await page().screenshot({ path: join(process.env.DEBUG, `${session.language}-${name}.png`) });
    }
  }
  return failed;
}

/// Legt eine Datei über dem Fenster ab, als käme sie aus dem Dateimanager.
export async function drop(page, name, bytes) {
  await page.evaluate(({ name, base64 }) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))], name));
    for (const type of ['dragover', 'drop']) {
      document.querySelector('#searchinput').dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: transfer }));
    }
  }, { name, base64: bytes.toString('base64') });
}
