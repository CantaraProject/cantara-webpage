// Legt für eine Sprache die Beispieldateien an: Predigt, Ankündigungen, Liturgie.
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

export async function decks(t, cantara, folder) {
  const Pptx = createRequire(join(cantara, 'package.json'))('pptxgenjs');
  mkdirSync(folder, { recursive: true });
  const rtl = t.rtl ? { rtlMode: true } : {};
  const deck = async (name, slides) => {
    const pptx = new Pptx();
    pptx.defineLayout({ name: 'HD', width: 13.333, height: 7.5 });
    pptx.layout = 'HD';
    for (const { colour, title, lines, size = 66 } of slides) {
      const slide = pptx.addSlide();
      slide.background = { color: colour };
      slide.addShape('rect', { x: 0, y: 6.9, w: 13.333, h: 0.6, fill: { color: 'F2B84B' } });
      slide.addText(title, { x: 0.8, y: 1.6, w: 11.7, h: 1.8, fontSize: size, bold: true, color: 'FFFFFF', align: 'center', fontFace: 'Arial', ...rtl });
      slide.addText(lines.join('\n'), { x: 0.8, y: 3.5, w: 11.7, h: 2.6, fontSize: 36, color: 'FFFFFF', align: 'center', valign: 'top', fontFace: 'Arial', ...rtl });
    }
    await pptx.writeFile({ fileName: join(folder, `${name}.pptx`) });
    return join(folder, `${name}.pptx`);
  };
  const [sermon, topic, points, reference] = t.sermon;
  const [notices, ...announced] = t.notices;
  const [creed, first, second] = t.creed;
  const files = {
    sermon: await deck(sermon, [
      { colour: '24405C', title: topic, lines: [reference] },
      ...points.map((point, index) => ({ colour: '24405C', title: `${index + 1}. ${point}`, lines: [reference] })),
    ]),
    notices: await deck(notices, announced.map(([title, line], index) => (
      { colour: ['2F6B57', '8A4B2A', '1F5F8B'][index], title, lines: [line] }))),
    creed: join(folder, `${creed}.md`),
  };
  writeFileSync(files.creed, `## ${creed}\n\n${first.replaceAll('\n', '  \n')}\n\n---\n\n${second.replaceAll('\n', '  \n')}\n`);
  return files;
}
