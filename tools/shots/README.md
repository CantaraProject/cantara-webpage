# Retaking the screenshots

These programs operate Cantara in the browser and take the handbook's images in all languages, including the red numbers. `labels.mjs` reads the labels from Cantara's translations. Sample texts and Bibles for each language are listed in `texts.mjs`.

## Preparation

- A clone of [Cantara](https://github.com/CantaraProject/Cantara) in which you have run `npm ci`. It provides Playwright and the tools for the sample slides.
- `ffmpeg` with WebP support, and the fonts Georgia (or a substitute with the same name) and Noto, including Arabic and Chinese.
- Two web builds of Cantara, one with the songs from `hymns-de` and one with `hymns-en`. `node serve.mjs <folder> <port>` serves each of them under `/Cantara/`.
- The Bibles named under `bible` and `second` in `texts.mjs`. Each is available as `<name>_usfm.zip` at <https://ebible.org/Scriptures/>.
- For the images of the server, a running Cantara server with an empty database. `tests/server/start-server.mjs` in Cantara shows how to start one.

| Variable | Meaning |
|---|---|
| `CANTARA` | folder with the clone of Cantara |
| `BIBLES` | folder with the Bible files |
| `DECKS` | folder for the sample slides, will be filled |
| `SITE_DE`, `SITE_EN` | addresses of the two web builds, such as `http://127.0.0.1:8101/Cantara/` |
| `SERVER` | address of the Cantara server, only for `server.mjs` |
| `LIBRARIES` | folder containing `hymns-de` and `hymns-en`, only for `server.mjs` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | login for the server, only for `server.mjs` |
| `OUT` | destination folder, `assets/img/shots` by default |
| `ONLY` | take only these images, separated by commas |
| `DEBUG` | folder for images of the places where something went wrong |

## Taking the screenshots

```bash
node demo.mjs de en es pt fr uk ru ar fa zh
node server.mjs de en es pt fr uk ru ar fa zh
ONLY=bible,bible-read node demo.mjs de
```

Each language takes a few minutes. You may run several calls with different languages at the same time, but only one of `server.mjs`. Lines containing `FEHLER` (German for “error”) name images that could not be taken.

`share` is not created here. The image comes from the demonstration video and shows a setting that exists only in the installed version.
