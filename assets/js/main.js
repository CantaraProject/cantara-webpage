// Demo: Erst nach dem Klick wird etwas von einer anderen Adresse geladen.
document.querySelectorAll('.stage[data-demo]').forEach((stage) => {
  const button = stage.querySelector('button');
  button.hidden = false;
  button.addEventListener('click', () => {
    // Auf schmalen Bildschirmen ist ein eigener Tab brauchbarer als ein Rahmen.
    if (matchMedia('(max-width: 48rem)').matches) {
      window.open(stage.dataset.demo, '_blank', 'noopener');
      return;
    }
    const frame = document.createElement('iframe');
    // Im Rahmen muss die Präsentation in demselben Tab bleiben: Ein neuer Tab
    // sieht den Speicher des Rahmens nicht und zeigte ein altes Lied oder nichts.
    const address = new URL(stage.dataset.demo);
    address.searchParams.set('presentation', 'same-tab');
    frame.src = address;
    frame.title = stage.dataset.title;
    frame.allow = 'fullscreen';
    stage.replaceChildren(frame);
    frame.focus();
  });
});

// Kapitelliste: auf schmalen Bildschirmen zugeklappt beginnen.
if (matchMedia('(max-width: 60rem)').matches) {
  document.querySelector('.chapters details')?.removeAttribute('open');
}

// Suche im Handbuch. Teilwortsuche, damit sie auch für Chinesisch taugt.
const search = document.querySelector('form.search');
if (search) {
  const field = search.querySelector('input');
  const list = search.querySelector('.results');
  let pages;
  const load = () => (pages ??= fetch(search.dataset.index).then((answer) => answer.json()));

  field.addEventListener('focus', load, { once: true });
  search.addEventListener('submit', (event) => {
    event.preventDefault();
    list.querySelector('a')?.click();
  });
  field.addEventListener('input', async () => {
    const words = field.value.toLowerCase().split(/\s+/).filter(Boolean);
    const all = await load();
    // Während des Ladens kann weitergetippt worden sein.
    if (field.value.toLowerCase().split(/\s+/).filter(Boolean).join() !== words.join()) return;
    list.hidden = words.length === 0;
    list.replaceChildren();
    if (!words.length) return;

    const hits = all
      .map((page) => {
        const title = page.title.toLowerCase();
        const text = page.text.toLowerCase();
        if (!words.every((word) => title.includes(word) || text.includes(word))) return null;
        const score = words.reduce(
          (sum, word) => sum + (title.includes(word) ? 50 : 0) + text.split(word).length, 0);
        // Der Ausschnitt zeigt die ganze Eingabe, sonst das längste Wort.
        const whole = text.indexOf(words.join(' '));
        const longest = [...words].sort((a, b) => b.length - a.length)[0];
        return { page, score: score + (whole >= 0 ? 20 : 0), at: whole >= 0 ? whole : text.indexOf(longest) };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    for (const { page, at } of hits) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.url;
      link.textContent = page.title;
      item.append(link);
      if (at >= 0) {
        const excerpt = document.createElement('small');
        const from = Math.max(0, at - 30);
        excerpt.textContent = (from ? '…' : '') + page.text.slice(from, at + 60).replace(/\s+/g, ' ') + '…';
        item.append(excerpt);
      }
      list.append(item);
    }
    if (!hits.length) {
      const item = document.createElement('li');
      item.textContent = search.dataset.none;
      list.append(item);
    }
  });
}

// Sprachauswahl: ein Klick daneben oder Escape schließt sie.
const langs = document.querySelector('.langs');
document.addEventListener('click', (event) => {
  if (!langs.contains(event.target)) langs.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && langs.open) {
    langs.open = false;
    langs.querySelector('summary').focus();
  }
});
