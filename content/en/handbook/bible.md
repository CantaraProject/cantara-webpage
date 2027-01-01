---
title: Showing and reading Bible passages
linkTitle: Bible passages
description: Adding translations, putting Bible passages into the running order, comparing translations and reading the Bible.
weight: 45
part: 2
---

A Bible passage is an element of its own in the running order. Cantara divides the text into slides by itself and can show it in several translations at once.

## Adding a translation {#add}

Cantara does not come with a Bible. You set up at least one translation once under *Settings → Bible*.

{{< shot name="bible-settings" alt="Settings, Bible section, with installed translations and the catalogue" >}}
1. *Add from a file (USFM, OSIS or JSON)* reads a file you already have.
2. This list contains more than 30 translations from eBible.org that may be passed on, among them the King James Version, the World English Bible and the American Standard Version.
3. *Download* fetches the selected translation.
{{< /shot >}}

In the installed program, the translation is available right away. In the browser, only the file is downloaded. Add it with the first button afterwards.

If you have a folder of your own or a library on a [Cantara server](handbook/server-use), you can also store the translation there with *Add new translations to*. Translations that are in your [repositories](handbook/repositories#filetypes) are found by Cantara without any further steps.

> [!WARNING]
> Most newer translations are protected by copyright. Check with the publisher whether you may store the text and show it in a service.

## Putting a Bible passage into the running order {#choose}

{{< shot name="bible" alt="Selection window with the Bible opened" >}}
1. The book symbol on the left opens the Bible.
2. Type the passage, for example `John 15:1-8`, and press <kbd>Enter</kbd>. Or choose book, chapter and verses from the lists below.
3. Tick the translations. If there are several, a number shows their order.
4. Further down you set the arrangement and the details. *Add passage* then puts the passage into the running order.
{{< /shot >}}

These details are possible:

- **Arrangement:** *Side by side* is good for comparing, *One below the other* leaves more room for long lines.
- **Source:** *Show the reference* and *Show the name of the translation* are switched on separately, and so are the verse numbers.
- *Verses per slide at most*: if you leave the field empty, Cantara fits the amount to the space.
- **Title:** stands on a slide of its own before the text, for example “Scripture reading”.
- **Heading:** stands above the text on every slide.

Everything except the passage itself can be changed later in the *Specific* section. For another passage, remove the element and add a new one.

## How the text is divided {#slides}

{{< shot name="plain-bible" alt="Slide with a Bible passage in two translations side by side" >}}{{< /shot >}}

Cantara works out how much fits on a slide from the font size and the margins of the [design](handbook/designs). It prefers to break at the end of a paragraph or sentence, and all translations change at the same verse. If you want less text on a slide, choose a larger font or limit the number of verses.

Not every Bible counts the verses in the same way. Many German editions count the heading of a psalm, English ones do not. Cantara still puts the same text side by side and gives each translation its own numbering, for example *Psalm 51,3* next to *Psalm 51:1*.

## Reading the Bible and comparing translations {#read}

{{< shot name="bible-read" alt="Detail view with a chapter of the Bible in two translations" >}}
1. In the detail view, choose a translation, then book and chapter. At the end of the text you turn to the next chapter.
2. *Compare* puts other translations next to it.
{{< /shot >}}

The font size can be adjusted. Reading changes nothing in the running presentation.

## Good to know

- A saved running order contains the wording of the passage. It also appears on a computer without this translation.
- The full-text search in the selection window does not search the Bible.
- Notes, cross references and the deuterocanonical books are not shown.
