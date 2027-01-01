// Die Beschriftungen von Cantara in einer Sprache, aus `locales/` und
// `translations/`: labels(cantara, 'fr')('detail.tab_chords').
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/// Liest nur, was in diesen Dateien vorkommt: verschachtelte Schlüssel mit
/// einzeiligen Werten.
function read(file, into) {
  const path = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const found = line.match(/^( *)([\w-]+):(?: (.*))?$/);
    if (!found) continue;
    const [, indent, key, value] = found;
    path.length = indent.length / 2;
    path.push(key);
    if (value) into[path.join('.')] = value.startsWith('"') ? JSON.parse(value) : value.trim();
  }
}

export function labels(cantara, language) {
  const known = {};
  const own = ['de', 'en'].includes(language);
  if (own) for (const file of readdirSync(join(cantara, 'locales'))) read(join(cantara, 'locales', file), known);
  else read(join(cantara, 'translations', `${language === 'zh' ? 'zh-Hans' : language}.yml`), known);
  return (key) => {
    const label = known[own ? `${key}.${language}` : key];
    if (!label) throw new Error(`Keine Beschriftung ${key} in ${language}`);
    return label.trim();
  };
}
