---
title: "Song slides: how songs are divided"
linkTitle: Song slides
description: Lines per slide, several languages, notes, title slide and song details.
weight: 80
part: 3
---

The **song slide settings** determine how a song is turned into slides. You find them under *Settings → Song slide settings*. Use *Duplicate* to create several, for example “Four lines” and “English and Chinese”, and pick the right one in the selection window.

## The most important switches

{{< shot name="slide-settings" alt="Song slide settings with three switches marked" >}}
1. *Show title slide* begins each song with a slide showing only the title.
2. *Show spoiler* shows the first lines of the next slide in small type, so that the congregation knows how the song goes on.
3. *Empty slide at the end* keeps the background in place until the next element begins.
{{< /shot >}}

**Maximum lines per slide** divides long verses. If the field is empty, each verse appears in full on one slide. Four lines work well in large rooms.

## Languages and notes

Under *Layout*, you choose one of three options:

- **One language:** Unless you specify otherwise, Cantara takes the song's default language. A language code such as `en` or `zh` sets a particular one.
- **Several languages:** The texts appear one below the other, either all of them or only those you name.
- **Notation and languages:** You put together line by line what appears. The notes include the words of the first language, and further languages follow below.

If a song lacks the chosen language, Cantara shows the default language. The switch for *Jianpu* replaces the staff on the slides with numbers.

With the switch *Text with chords*, the slides show the chords above the syllables. Usually this is not meant for the projector but for a screen in front of the band: create song slide settings of their own for it and assign them to the right [view](handbook/network#views).

### Example: English and Chinese together {#bilingual}

1. Select one of the settings, click *Duplicate* and name the copy “English and Chinese”.
2. Under *Layout*, choose *Several languages* and enter `en` and `zh` in this order.
3. Set *Maximum lines per slide* to 2. Each slide then has two lines in each language.
4. In the selection window, choose this setting under *General*.

The song itself has to contain the lyrics in both languages. [Editing songs](handbook/songs) and [The song formats](handbook/song-format) explain how to add the second one.

## Song details: author, copyright and more {#meta}

The *Meta information template* determines which song details appear. The name of a [tag](handbook/songs#tags) goes in double curly braces:

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

For a song whose author is known, this gives “Amazing Grace (John Newton)”, otherwise just “Amazing Grace”. `{{#if …}}` avoids empty parentheses. A template may have several lines:

```handlebars
{{#if author}}Words: {{author}}{{/if}}
{{#if composer}}Music: {{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}CCLI Song # {{ccli_song_number}}{{/if}}
```

The preview beside it shows the result for an example. Below, you choose whether the details appear on every slide, on the title slide, on the first slide or on the last.

> [!TIP]
> Songs under a CCLI license usually require you to give the title, the writers, the copyright and your license number. Since your license number never changes, simply write it into the template as text.

## Passing on settings

*Export...* saves a file with the extension `.cantara-slides.json`. It too is opened with *Import...* in the selection window.
