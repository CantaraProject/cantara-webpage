---
title: Moving from Cantara 2
description: What Cantara 3 takes over and what has changed since the previous version.
weight: 130
part: 5
---

## What happens by itself

If Cantara 3 finds a Cantara 2 configuration when it first starts, it sets itself up accordingly and skips the assistant. It takes over:

- your song folder,
- colors, font, alignment, margins and background picture as the design “Cantara 2”,
- title slide, preview, metadata line and line breaks as the song slide settings “Cantara 2”.

A window shows what was found. Underlined and struck-through text no longer exists in Cantara 3.

> [!NOTE]
> Settings are taken over only at the very first start. On Linux, a Flatpak version only finds the settings of another Flatpak version. In all other cases, add your song folder by hand under [Repositories](handbook/repositories).

## Your files

Cantara 3 still reads `.song` files and does not change them on its own. Both versions can use the same folder. However, wait until you no longer need Cantara 2 before converting songs to `.song.yml`, because the original is deleted in the process.

Running orders saved in Cantara 2 with the extensions `.songtex` and `.json` can be opened with the *Import...* button in the selection window.

## What has a new name or works differently

| Cantara 2 | Cantara 3 |
|---|---|
| one song repository folder | any number of [repositories](handbook/repositories) |
| one presentation style | several [designs](handbook/designs) and [song slide settings](handbook/song-slides) |
| `{author}` in the metadata line (depending on the version) | `{{author}}` |
| `{%author%}Author: {author}{%end%}` (depending on the version) | `{{#if author}}Author: {{author}}{{/if}}` |
| second window for controlling | [presenter console](handbook/presenting#console), also from a phone |
| songs only | also Bible passages, pictures, PDF, PowerPoint, videos and Markdown |
