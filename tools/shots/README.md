# Bildschirmfotos neu aufnehmen

Diese Programme bedienen Cantara im Browser und nehmen die Bilder des Handbuchs in allen Sprachen auf, samt den roten Nummern. Die Beschriftungen liest `labels.mjs` aus den Übersetzungen von Cantara. Beispieltexte und Bibeln je Sprache stehen in `texts.mjs`.

## Vorbereiten

- Ein Klon von [Cantara](https://github.com/CantaraProject/Cantara), darin `npm ci`. Von dort kommen Playwright und die Werkzeuge für die Beispielfolien.
- `ffmpeg` mit WebP sowie die Schriften Georgia (oder ein gleich benannter Ersatz) und Noto einschließlich Arabisch und Chinesisch.
- Zwei Web-Builds von Cantara, einer mit den Liedern aus `hymns-de`, einer mit `hymns-en`. Jeden liefert `node serve.mjs <ordner> <port>` unter `/Cantara/` aus.
- Die in `texts.mjs` unter `bible` und `second` genannten Bibeln. Jede liegt als `<name>_usfm.zip` auf <https://ebible.org/Scriptures/>.
- Für die Bilder des Servers ein laufender Cantara-Server mit leerer Datenbank. Wie man ihn startet, zeigt `tests/server/start-server.mjs` in Cantara.

| Variable | Bedeutung |
|---|---|
| `CANTARA` | Ordner mit dem Klon von Cantara |
| `BIBLES` | Ordner mit den Bibeldateien |
| `DECKS` | Ordner für die Beispielfolien, wird gefüllt |
| `SITE_DE`, `SITE_EN` | Adressen der beiden Web-Builds, etwa `http://127.0.0.1:8101/Cantara/` |
| `SERVER` | Adresse des Cantara-Servers, nur für `server.mjs` |
| `LIBRARIES` | Ordner, der `hymns-de` und `hymns-en` enthält, nur für `server.mjs` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Anmeldung am Server, nur für `server.mjs` |
| `OUT` | Zielordner, sonst `assets/img/shots` |
| `ONLY` | nur diese Bilder aufnehmen, durch Kommas getrennt |
| `DEBUG` | Ordner für Bilder der Stellen, an denen etwas nicht ging |

## Aufnehmen

```bash
node demo.mjs de en es pt fr uk ru ar fa zh
node server.mjs de en es pt fr uk ru ar fa zh
ONLY=bible,bible-read node demo.mjs de
```

Eine Sprache dauert einige Minuten. Mehrere Aufrufe mit verschiedenen Sprachen dürfen gleichzeitig laufen, bei `server.mjs` nur einer. Zeilen mit `FEHLER` nennen Bilder, die nicht gelungen sind.

`share` entsteht nicht hier. Das Bild stammt aus dem Vorführvideo und zeigt eine Einstellung, die es nur in der installierten Fassung gibt.
