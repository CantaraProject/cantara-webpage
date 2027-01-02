# Website for Cantara 3

Home page and handbook of [Cantara 3](https://github.com/CantaraProject/Cantara) in ten languages: English, German, Spanish, Portuguese, French, Ukrainian, Russian, Arabic, Farsi and Chinese. The root address opens the language set in the browser, or English if that language is not available. The site is generated from Markdown files with [Hugo](https://gohugo.io) and needs neither a third-party theme nor Node.js.

## Viewing the site locally

You need Hugo *extended*; version 0.173.2 has been tested.

```bash
hugo server
```

The site is then available at <http://localhost:1313>. Running `hugo` without further arguments writes it to `public/`.

## Structure

| Path | Contents |
|---|---|
| `content/<language>` | all texts, with the handbook under `handbook/` |
| `i18n/` | short labels such as “Next chapter” |
| `layouts/`, `assets/css`, `assets/js` | templates, styling, search |
| `assets/img/shots/<language>` | screenshots for the handbook |
| `tools/shots` | programs that take these screenshots, see the [instructions](tools/shots/README.md) |
| `static/media` | demonstration video |
| `hugo.toml` | languages, addresses and settings |

The home page shows the web version of Cantara (`demo` in `hugo.toml`) in a frame and adds `?presentation=same-tab` to its address, so that presentations stay in the frame.

## Writing texts

A handbook chapter starts with these fields:

```yaml
---
title: Heading of the page
linkTitle: Short name for the navigation
description: One sentence about the contents.
weight: 50  # order, in steps of ten
part: 2     # section in the navigation, names in i18n/*.toml
---
```

Links to other pages give the path without the language: `[Designs](handbook/designs#monitor)`. If the target page does not exist, the build stops with an error message. Anchors are not checked.

Write notes as `> [!NOTE]`, `> [!TIP]` or `> [!WARNING]`.

A screenshot with an explanation of the red numbers:

```markdown
{{< shot name="selection" alt="Description of the image" >}}
1. Explanation of the first marker
2. Explanation of the second marker
{{< /shot >}}
```

The markers are part of the image. The home page and the examples use separate images without markers (`plain-…`). If Cantara's interface changes, the programs in [`tools/shots`](tools/shots/README.md) retake the images in all languages. If an image is missing in a language, the English one is shown. This now applies only to `share` (taken from the English demonstration video), `cantara2` (Cantara 2 on the page `about.md`, taken from the previous website) and `cantara2-chile` (photo of a church service on the same page).

Names in italics such as `*Settings*` appear exactly like that in Cantara's interface. If a translation changes there, the handbook has to be updated as well.

## Adding a language

1. In `hugo.toml`, add a section `[languages.xx]` modelled on the existing ones. `shots` names the folder with the screenshots. Languages written from right to left also need `direction = "rtl"`.
2. Copy `i18n/en.toml` to `i18n/xx.toml` and translate it.
3. Copy `content/en` to `content/xx` and translate it. Keep the file names the same so that the language menu finds the matching page.

## Publishing

`.github/workflows/pages.yml` builds the site on every push to `master` or `main` and publishes it on GitHub Pages. For this, “GitHub Actions” must be selected as the source under *Settings → Pages* in the repository. The workflow takes the address from GitHub, including when a custom domain or a subpath is used.

The site will first be available at `new.cantara.app`. Once Cantara 3 has been released as a stable version, it will take over `cantara.app`, and the existing website will move to `old.cantara.app`. The following then needs to be changed:

1. in `hugo.toml`, set `baseURL` to `https://cantara.app/` and `oldsite` to `https://old.cantara.app`,
2. in `.github/workflows/pages.yml`, the fallback address after `BASE_URL`,
3. in the repository, the custom domain under *Settings → Pages*.
