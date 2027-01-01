// Nimmt die Bildschirmfotos der Servervariante auf.
//   node server.mjs de en …
// Der Server muss laufen und darf nur zum Ausprobieren da sein, siehe README.md.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { CANTARA, env, shoot, start } from './common.mjs';
import { decks } from './decks.mjs';

const SERVER = env('SERVER');
const ADMIN = { email: env('ADMIN_EMAIL', 'admin@example.org'), password: env('ADMIN_PASSWORD', 'admin-password') };
const PASSWORD = 'a long enough password';
const LIBRARIES = env('LIBRARIES');
const { request } = createRequire(join(CANTARA, 'package.json'))('playwright');

async function ok(answer) {
  if (!answer.ok()) throw new Error(`${answer.url()}: ${answer.status()} ${await answer.text()}`);
  return answer;
}

async function language(name) {
  const session = await start(name);
  const { t, l } = session;
  const api = await request.newContext({ baseURL: SERVER, extraHTTPHeaders: { 'Accept-Language': t.locale } });
  await ok(await api.post('/api/v1/auth/login', { data: ADMIN }));
  const tenant = (await (await api.get('/api/v1/me')).json()).tenants[0].tenant.uuid;
  const base = `/api/v1/tenants/${tenant}`;

  const known = await (await api.get(`${base}/groups`)).json();
  const group = (known.find((one) => one.name === t.people[1])
    ?? await (await ok(await api.post(`${base}/groups`, { data: { name: t.people[1] } }))).json()).uuid;

  // Jede Sprache beginnt mit einer leeren Gemeinde.
  for (const kind of ['selections', 'libraries']) {
    for (const old of await (await api.get(`${base}/${kind}`)).json()) await api.delete(`${base}/${kind}/${old.uuid}`);
  }
  const library = (await (await ok(await api.post(`${base}/libraries`, { data: { name: l('settings.source_type.songs') } }))).json()).uuid;
  const put = (file) => api.post(`${base}/libraries/${library}/items`, {
    multipart: { file: { name: basename(file), mimeType: 'application/octet-stream', buffer: readFileSync(file) } },
  }).then(ok);
  const songs = join(LIBRARIES, `hymns-${t.library}`);
  const wanted = readdirSync(songs, { recursive: true }).filter((file) => /\.(song\.yml|song|cssf|ccli|chordpro)$/.test(file));
  const mine = wanted.filter((file) => t.songs.some((title) => basename(file).startsWith(title)));
  for (const file of [...new Set([...mine, ...wanted.slice(0, 12)])]) await put(join(songs, file));
  const files = await decks(t, CANTARA, join(env('DECKS'), name));
  for (const file of Object.values(files)) await put(file);

  // Der eine stellt den Ablauf zusammen und gibt die Präsentation frei.
  const context = await session.context();
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  await page.goto(`${SERVER}/login?next=%2F`);
  await page.locator('input[type=email]').fill(ADMIN.email);
  await page.locator('input[type=password]').fill(ADMIN.password);
  await page.locator('button[type=submit]').click();
  await page.locator('.selection_item').first().waitFor({ timeout: 60000 });
  for (const title of t.songs) {
    await page.locator('.selection_item').filter({ hasText: title }).first().click();
    await page.waitForTimeout(300);
  }
  await page.locator('footer button').filter({ hasText: l('selection.server_selections') }).first().click();
  const saving = page.locator('.server-selections-modal');
  await saving.locator('button').first().waitFor();
  await saving.locator('button').first().click();
  await page.locator('dialog[open] input').fill(t.order);
  await page.locator('dialog[open] button').last().click();
  await saving.getByText(t.order).first().waitFor();
  await saving.locator('button').last().click();

  await page.locator('.swipe-panel').last().locator('[role=group] > button').first().click();
  await page.locator('.swipe-panel').last().locator('select').first().selectOption('1');
  const panel = page.locator('#other-devices');
  await panel.locator('.share-permissions summary').click();
  await panel.locator('.session-permission-add').selectOption({ label: t.people[1] });
  const may = panel.locator('.session-permission');
  await may.nth(0).locator('select').selectOption('watch');
  await may.filter({ hasText: t.people[1] }).locator('select').selectOption('control');
  await panel.getByRole('switch').click();
  await panel.locator('.stream-address').first().waitFor();
  const permissions = panel.locator('.share-permissions');
  if (!await permissions.evaluate((e) => e.open)) await permissions.locator('summary').click();
  // Niemand soll 127.0.0.1 für die Adresse halten, die hier erscheint.
  await panel.evaluate((e, [from, to]) => {
    const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) walker.currentNode.data = walker.currentNode.data.replace(from, to);
  }, [SERVER, 'https://cantara.example.org']);
  await permissions.evaluate((e) => e.scrollIntoView({ block: 'end' }));
  await shoot(session, page, 'server-share', [panel.locator('.share-order'), panel.locator('.share-permissions')]);
  const opened = page.waitForEvent('popup');
  await page.locator('footer button').last().click();
  await opened;

  // Ein anderer öffnet denselben Ablauf in seinem Browser.
  const order = (await (await api.get(`${base}/selections`)).json()).find((one) => one.name === t.order);
  const email = `${name}-${Date.now()}@example.org`;
  const invited = await (await ok(await api.post(`${base}/invitations`, { data: { email } }))).json();
  const member = await request.newContext({ baseURL: SERVER });
  await ok(await member.post('/api/v1/auth/register', {
    data: { email, password: PASSWORD, display_name: 'Jonas Keller', invitation: invited.link.split('/').pop() },
  }));
  const { user } = await (await member.get('/api/v1/me')).json();
  await ok(await api.put(`${base}/groups/${group}/members`, { data: { user: user.uuid, role: 'member' } }));
  for (const [kind, uuid] of Object.entries({ library, selection: order.uuid })) {
    await ok(await api.post(`${base}/grants/${kind}/${uuid}`, { data: { grantee: { type: 'user', uuid: user.uuid }, role: 'read' } }));
  }
  const second = await session.context({ storageState: await member.storageState() });
  const other = await second.newPage();
  other.setDefaultTimeout(15000);
  await other.goto(`${SERVER}/`);
  await other.locator('.selection_item').first().waitFor({ timeout: 60000 });
  await other.locator('footer button').filter({ hasText: l('selection.server_selections') }).first().click();
  const dialog = other.locator('.server-selections-modal');
  await dialog.locator('.running-now').waitFor();
  await shoot(session, other, 'server-join', [dialog.locator('.running-now'), dialog.locator('.offer-buttons')]);
  await session.browser.close();
}

let failed = 0;
for (const name of process.argv.slice(2)) {
  try { await language(name); } catch (error) { failed += 1; console.error(`FEHLER ${name}: ${error.message.slice(0, 600)}`); }
}
process.exit(failed ? 1 : 0);
