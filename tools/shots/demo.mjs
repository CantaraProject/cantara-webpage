// Nimmt die Bildschirmfotos auf, für die kein Server nötig ist.
//   node demo.mjs de en …
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { CANTARA, drop, env, shoot, start, steps } from './common.mjs';
import { decks } from './decks.mjs';

const BIBLES = env('BIBLES');
const DECKS = env('DECKS');
const SITES = { de: env('SITE_DE'), en: env('SITE_EN') };
// Die Morgendämmerung steht an zweiter Stelle der mitgelieferten Designs.
const DAWN = '1';

async function language(name) {
  const session = await start(name);
  const { t, l } = session;
  const files = (await decks(t, CANTARA, join(DECKS, name))) ?? {};
  const site = SITES[t.library];
  let page, popup;

  const settle = (ms = 400) => page.waitForTimeout(ms);
  const song = (title) => page.locator('.selection_item').filter({ hasText: title }).first();
  const kind = (index) => page.locator('.selection-sidebar-item').nth(index);
  const chosen = () => page.locator('#selected-items-list > .selected-item');
  const options = (index) => page.locator('.swipe-panel').last().locator('[role=group] > button').nth(index);
  const footer = (index) => page.locator('footer button').nth(index);
  const jump = async (section) => {
    await page.locator(`#settings-${section}`).evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await settle();
  };
  const close = async () => { await page.keyboard.press('Escape'); await settle(300); };

  /// Ein frisches Cantara mit dem hellen Morgen als Design für alles.
  async function open(titles = t.songs, address = site) {
    await page?.context().close();
    page = await (await session.context()).newPage();
    page.setDefaultTimeout(10000);
    await page.goto(address);
    await page.locator('.selection_item').first().waitFor({ timeout: 60000 });
    for (const title of titles) { await song(title).click(); await settle(250); }
    if (titles.length) await design();
  }
  async function design() {
    await options(0).click();
    await page.locator('.swipe-panel').last().locator('select').first().selectOption(DAWN);
    await settle();
  }
  const names = [];
  async function bibles() {
    names.length = 0;
    await footer(0).click();
    await page.locator('#settings-bibles').waitFor();
    for (const [index, slug] of [t.bible, t.second].entries()) {
      await page.locator('#bible-file').setInputFiles(join(BIBLES, `${slug}_usfm.zip`));
      await page.locator('.bible-modules li').nth(index).waitFor({ timeout: 60000 });
      // Die Liste ist nach Kürzeln sortiert; neu ist der Name, der noch fehlte.
      const all = (await page.locator('.bible-modules li').allInnerTexts()).map((text) => text.trim().split('\n')[0].trim());
      names[index] = all.find((one) => one !== names[0] || index === 0);
    }
  }
  async function leaveSettings() {
    await page.locator('footer button').last().click();
    await page.locator('#searchinput').waitFor();
    await settle();
  }
  async function present() {
    const opened = page.waitForEvent('popup', { timeout: 20000 });
    await footer(4).click();
    popup = await opened;
    await popup.setViewportSize({ width: 1380, height: 780 });
    await page.locator('.presenter-controls').waitFor();
    await settle(1500);
  }
  const control = (index) => page.locator('.presenter-controls button').nth(index);
  const view = (index) => page.locator('.view-toggle-btn').nth(index);

  const list = {
    async _open() { await open(); },
    async selection() {
      await song(t.songs[2]).evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await shoot(session, page, 'plain-selection');
      await shoot(session, page, 'selection', [page.locator('#searchinput'), song(t.songs[2]), [chosen().first(), chosen().last()], footer(4)]);
    },
    async 'import-export'() { await shoot(session, page, 'import-export', [page.locator('#import'), page.locator('#export-selection')]); },
    async general() {
      const panel = page.locator('.swipe-panel').last();
      await shoot(session, page, 'general', [panel.locator('select').first(), panel.locator('button', { hasText: l('selection.presentation_options.views.open') }), page.locator('.team-open button')]);
    },
    async views() {
      await page.locator('.swipe-panel').last().locator('button', { hasText: l('selection.presentation_options.views.open') }).click();
      await page.locator('.view-list-modal').waitFor();
      await shoot(session, page, 'views');
      await page.locator('.view-list-modal button').last().click();
      await settle();
    },
    async export() {
      await page.locator('#export-selection').click();
      const dialog = page.locator('.export-menu-modal');
      await dialog.waitFor();
      await shoot(session, page, 'export', [dialog.locator('.export-menu-sidebar, nav, ul').first(), dialog.locator('.export-menu-actions button').last()]);
      await dialog.locator('.export-menu-actions button').first().click();
      await settle();
    },
    async 'song-options'() {
      await chosen().first().click();
      await options(1).click();
      await page.setViewportSize({ width: 1380, height: 900 });
      await settle(1200);
      await shoot(session, page, 'song-options', [options(1), page.locator('.song-options-order')]);
      await page.setViewportSize({ width: 1380, height: 780 });
    },
    async search() {
      await page.locator('#searchinput').fill(t.find);
      await page.locator('.search-result-title').first().waitFor();
      await shoot(session, page, 'plain-search');
      await shoot(session, page, 'search', [page.locator('#searchinput'), page.locator('.search-results > *').first()]);
      await page.locator('#searchinput').fill('');
      await settle();
    },
    async team() {
      await options(0).click();
      await page.locator('.team-open button').click();
      await page.locator('.team-stage svg').first().waitFor({ timeout: 20000 });
      await settle(1500);
      await shoot(session, page, 'plain-team');
      await shoot(session, page, 'team', [page.locator('.team-paging'), page.locator('.team-sync'), page.locator('.team-size')]);
      const layout = page.locator('.team-notes-layout button');
      await layout.nth(1).click();
      await settle(1500);
      await shoot(session, page, 'team-notes', [layout.nth(0), layout.nth(1)]);
    },
    async 'team-chords'() {
      await page.locator('.team-modes button', { hasText: l('detail.tab_chords') }).click();
      await settle(800);
      await page.locator('.team-width > *').first().click();
      await page.locator('.team-width input').fill('45');
      await settle(800);
      await shoot(session, page, 'plain-chords');
      await shoot(session, page, 'team-chords', [page.locator('.team-modes button', { hasText: l('detail.tab_chords') }), [page.locator('.team-width'), page.locator('.team-width-choice')]]);
      await page.locator('.team-leave').click();
      await settle();
    },
    async detail() {
      await page.locator('#view-mode-toggle').click();
      await song(t.songs[0]).click();
      const tabs = page.locator('.detail-tabs button');
      await tabs.last().click();
      await page.locator('#detail-export').waitFor();
      await settle(2000);
      const buttons = page.locator('#detail-export').locator('xpath=..').locator('button');
      await shoot(session, page, 'detail', [buttons.nth(0), page.locator('#detail-add-to-selection'), page.locator('#detail-export')]);
    },
    async 'detail-export'() {
      await page.locator('#detail-export').click();
      await settle(800);
      await shoot(session, page, 'detail-export');
      await page.locator('.export-menu-actions button').first().click();
      await settle();
    },
    async chords() {
      const tab = page.locator('.detail-tabs button', { hasText: l('detail.tab_chords') });
      await tab.click();
      await settle(800);
      await shoot(session, page, 'chords', [tab]);
      await page.locator('#view-mode-toggle').click();
    },
    async slide() {
      await present();
      for (let i = 0; i < 1; i += 1) await control(1).click();
      await settle(1200);
      await shoot(session, popup, 'slide');
    },
    async console() {
      await shoot(session, page, 'plain-console');
      const elements = page.locator('.jump-sidebar-list');
      await shoot(session, page, 'console', [elements, control(0), control(1), control(2), control(3)]);
    },
    async 'console-notes'() {
      const notes = page.locator('.view-toggle-btn', { hasText: l('presenter.notes') }).first();
      await notes.click();
      await settle(1500);
      await shoot(session, page, 'console-notes', [notes]);
      await notes.click();
    },
    async grid() {
      await page.locator('.view-toggle-btn').last().click();
      await settle(1500);
      await shoot(session, page, 'grid', [page.locator('.view-toggle-btn').last()]);
      await control(4).click();
    },
    async _settings() { await open([]); await footer(0).click(); await page.locator('#settings-repositories').waitFor(); await settle(1000); },
    async sources() {
      const buttons = page.locator('.repository-actions button');
      await shoot(session, page, 'sources', [0, 1, 2, 3].map((i) => buttons.nth(i)));
    },
    async designs() {
      await jump('presentation');
      const dawn = page.locator('.presentation-design-selector-item').nth(1);
      const actions = page.locator('.presentation-design-layout > *').last().locator('button');
      await shoot(session, page, 'designs', [dawn, actions.nth(0), actions.nth(1), actions.nth(2)]);
    },
    async 'slide-settings'() {
      await page.locator('#settings-slides button').first().click();
      const option = (key) => page.locator('main label', { hasText: l(key) }).first();
      const marks = ['display.title_slide', 'display.show_spoiler', 'display.empty_last_slide'].map(option);
      await marks[0].waitFor();
      await page.locator('#slides-chords-over-text').evaluate((e) => e.closest('fieldset').scrollIntoView({ block: 'start' }));
      await shoot(session, page, 'slide-settings', marks);
      await page.locator('footer button').last().click();
      await settle();
    },
    async 'design-editor'() {
      await jump('presentation');
      await page.locator('.presentation-design-selector-item').nth(1).locator('.presentation-title').click();
      await page.locator('.presentation-design-layout > *').last().locator('button').first().click();
      await settle(1500);
      await shoot(session, page, 'design-editor', [page.locator('.design-preview-pane, .presentation-preview').last()]);
    },
    // Hier muss die Sammlung, die angehakt wird, noch fehlen.
    async _other() { await open([], SITES[t.library === 'de' ? 'en' : 'de']); await footer(0).click(); await settle(1000); },
    async public() {
      await page.locator('.repository-actions button').nth(1).click();
      const dialog = page.locator('.public-repositories-dialog');
      const one = dialog.locator('li').filter({ hasText: t.library === 'de' ? 'Liedgut' : 'English' }).first();
      await one.locator('input').check();
      await shoot(session, page, 'public', [one, dialog.locator('.export-menu-actions button').last()]);
    },
    async _bibles() { await open([]); await bibles(); },
    async 'bible-settings'() {
      await jump('bibles');
      const section = page.locator('#settings-bibles');
      await shoot(session, page, 'bible-settings', [page.locator('#bible-file'), page.locator('#bible-catalogue'), section.locator('.bible-catalogue a, #bible-download').first()]);
    },
    async bible() {
      await leaveSettings();
      await choose(2);
      await passage();
      await page.setViewportSize({ width: 1380, height: 1060 });
      await settle(800);
      await shoot(session, page, 'bible', [kind(5), page.locator('#bible-reference'), page.locator('.bible-translations'), page.locator('#bible-add')]);
      await page.setViewportSize({ width: 1380, height: 780 });
    },
    async 'plain-bible'() {
      await page.locator('#bible-add').click();
      await chosen().first().waitFor();
      await design();
      await present();
      await shoot(session, popup, 'plain-bible');
      await control(4).click();
      await settle();
    },
    async 'bible-read'() {
      await page.locator('#view-mode-toggle').click();
      await page.locator('.selection_item', { hasText: names[0] }).click();
      await page.locator('#bible-reader-book').selectOption('43');
      await settle();
      await page.locator('.bible-reader-tools select').nth(1).selectOption('15');
      await page.locator('.bible-beside summary').click();
      await page.locator('.bible-beside label', { hasText: names[1] }).locator('input').evaluate((e) => e.click());
      await page.locator('.bible-beside summary').click();
      await settle(800);
      await shoot(session, page, 'bible-read', [[page.locator('#bible-reader-book'), page.locator('.bible-reader-tools select').nth(1)], page.locator('.bible-beside')]);
    },

    // Der große Gottesdienst aus den Beispielen.
    async _service() {
      await open([]);
      await bibles();
      await leaveSettings();
      await choose(1);
      const put = async (file) => { const before = await chosen().count(); await drop(page, basename(file), readFileSync(file)); await chosen().nth(before).waitFor(); await settle(300); };
      const sing = async (title) => { await kind(0).click(); await song(title).click(); await settle(300); };
      await put(files.notices);
      await sing(t.songs[0]);
      await put(files.creed);
      await passage(t.reading);
      await page.locator('#bible-add').click();
      await sing(t.songs[1]);
      await put(files.sermon);
      await sing(t.songs[2]);
      await put(files.notices);
      await design();
    },
    async service() {
      await chosen().first().click();
      await options(1).click();
      await settle(1200);
      const turn = page.locator('.swipe-panel').last().locator('input[role=switch]').last();
      await turn.check();
      const seconds = page.locator('#timer-seconds-0');
      await seconds.fill('10');
      await seconds.press('Tab');
      await settle();
      const after = page.locator('.swipe-panel').last().locator('select').last();
      await after.selectOption({ label: l('selection.presentation_options.timer.after_last_slide.restart_chapter') });
      await after.evaluate((e) => e.scrollIntoView({ block: 'end' }));
      await shoot(session, page, 'service', [[chosen().first(), chosen().last()], [turn.locator('xpath=..'), after]]);
    },
    async 'service-console'() {
      await present();
      await page.locator('.jump-sidebar-list button').nth(3).click();
      await settle(1200);
      await shoot(session, page, 'service-console', [page.locator('.jump-sidebar-list')]);
    },
  };
  /// Wählt die ersten `count` Übersetzungen, die eigene Sprache zuerst. Die
  /// Reihenfolge steht in den gespeicherten Einstellungen: Über die Kästchen
  /// müsste die erste Übersetzung abgewählt werden, und daran ist Cantara beim
  /// Schreiben dieser Datei abgestürzt.
  async function choose(count) {
    await kind(5).click();
    const label = (name) => page.locator('.bible-translations label', { hasText: name });
    for (const name of names) await label(name).locator('input').setChecked(true, { force: true });
    await settle(800);
    const first = (await label(names[0]).locator('.bible-order').innerText()).trim() === '1';
    await page.evaluate(({ count, first }) => {
      for (const key of Object.keys(localStorage)) {
        let stored;
        try { stored = JSON.parse(localStorage.getItem(key)); } catch { continue; }
        if (!stored?.bible?.translations) continue;
        if (!first) stored.bible.translations.reverse();
        stored.bible.translations.length = count;
        localStorage.setItem(key, JSON.stringify(stored));
      }
    }, { count, first });
    await page.reload();
    await page.locator('.selection_item').first().waitFor({ timeout: 60000 });
  }
  /// Johannes 15,1–8 in den gewählten Übersetzungen.
  async function passage(title) {
    await kind(5).click();
    const picks = page.locator('.bible-picker select');
    for (const [index, value] of [[0, '43'], [1, '15'], [2, '1'], [3, '15'], [4, '8']]) {
      await picks.nth(index).selectOption(value);
      await settle(150);
    }
    if (title) await page.locator('.bible-title-field').fill(title);
    await settle(500);
  }
  const failed = await steps(session, list, () => page);
  await session.browser.close();
  return failed;
}

let failed = 0;
for (const name of process.argv.slice(2)) failed += await language(name);
process.exit(failed ? 1 : 0);
