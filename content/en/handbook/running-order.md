---
title: Putting together the running order
linkTitle: The running order
description: Find songs, add pictures, videos, PDF and PowerPoint files, and adjust each element individually.
weight: 40
part: 2
---

The selection window has three areas: the library on the left, the running order in the middle, and the presentation options on the right. On a narrow screen they sit side by side, and you swipe from one to the next.

## Searching {#search}

There is no need to click the search field first. Just start typing.

{{< shot name="search" alt="Search for “sweet the sound” with matching results" >}}
1. Cantara searches titles, lyrics, PDF files and Markdown texts. Small typing errors in the title do no harm.
2. Here, a line from the lyrics leads to the right song. Hymnal numbers are found as well, provided they are [recorded in the song](handbook/songs#tags).
{{< /shot >}}

Use <kbd>↓</kbd> and <kbd>↑</kbd> to move through the results and <kbd>Enter</kbd> to add the highlighted one. <kbd>Alt</kbd> together with a digit takes the result with that number, and <kbd>Esc</kbd> clears the search field.

In the same field you can also enter the address of a presentation that runs on another computer. Cantara then offers to join it, see [Other devices on the network](handbook/network#remote).

## Kinds of content

The symbols on the left edge switch between songs, pictures, videos, presentation files, Markdown texts and the Bible. Almost everything is added in the same way, with a click. Only for the Bible you choose the passage first, see [Bible passages](handbook/bible).

Files that are not in any repository can be dragged into the window from your file manager. They then belong only to the current running order and are gone once you quit Cantara. To keep them, use [*Import...*](handbook/import-export#import).

Right-clicking an element opens it in the detail view or shows information about the file.

## Settings for the whole presentation

{{< shot name="general" alt="General area with the design choice, views and team view marked" >}}
1. Under *General*, you choose the [design](handbook/designs) and the [song slide settings](handbook/song-slides) for all elements.
2. *Edit views…* determines what is shown on which screens and addresses. The chapter [Other devices on the network](handbook/network#views) explains this.
3. *Open the team view* shows the notes and lyrics of all elements, which is also useful for rehearsing beforehand.
{{< /shot >}}

## Settings for a single element {#single}

Click an element in the running order. The *Specific* area then shows what you can set differently for it.

{{< shot name="song-options" alt="Specific area with the verses of a song" >}}
1. Everything under *Specific* applies only to the selected element at this place in the running order.
2. Under *Order* you see the parts of the song as they are sung. Drag a part to another place, duplicate it or take it out.
{{< /shot >}}

Parts you have taken out are listed below under *Not in the order* and can be brought back from there. If a song has several saved orders, choose one above the list.

For songs, there are also:

- **Languages:** which languages of a multilingual song appear, and in what order.
- **Text and notes:** text only, *Text with chords*, notes, or notes with chords. You are offered what the song contains. Without notes, the text appears.
- **Key:** higher or lower in semitones.

For all elements, you can set:

- **Presentation Design:** *Default* uses the choice made under *General*.
- **Slide Transition:** fade, slide, zoom, or morph, in which one slide turns into the next.
- **Advance automatically:** You enter the seconds per slide and decide whether the last slide is followed by the next element or by the current one from the beginning. With one picture per announcement, this gives you an endless loop before the service.

A detailed example of such an endless loop is given under [A complete service](handbook/scenarios#service).

## Presentation files: PDF, PowerPoint and LibreOffice {#powerpoint}

PDF files and presentations share the list *Presentation files*. For the running order it makes no difference in which format a sermon comes: you click it, it appears slide by slide, and it has the same settings.

### PDF

Each page becomes a slide. To show only a part, enter it under *Specific* in the field *Pages*, for example `1-4`, `1,3-5` or `1-3+6`. An empty field shows the whole document.

### PowerPoint and LibreOffice

Cantara displays presentations in `.pptx` and `.odp` format itself. Neither PowerPoint nor LibreOffice has to be installed. Animations are played: *Next* first runs the next effect and turns to the following slide when none are left.

Some things are not reproduced:

- Films and sound within a slide. A still picture takes their place.
- Effects that begin when a particular object is clicked, and color changes.
- Slides that advance by themselves after a set time.
- The old `.ppt` format. Save such files as `.pptx` first.

> [!TIP]
> Go through a presentation from someone else in Cantara from beginning to end before the service. The included design “Black without borders” shows it right to the edges of the screen.

## Pictures and videos

For videos, you choose under *Specific* whether they start by themselves and whether they repeat. The presenter console has buttons for play, pause, seeking and volume.

MP4 and WebM are the safe formats. Files with the extensions `.mkv`, `.avi` or `.wmv` are not offered.

## Short texts with Markdown {#markdown}

You need no file for an announcement or a Bible verse. Open the Markdown texts on the left, write in the field *Add Markdown Text* and click *Add to Selection*. A line with three hyphens begins a new slide:

```markdown
# Welcome

The service begins at **10 o'clock**.

---

## After the service

- Coffee in the foyer
- Choir rehearsal at 12 noon
```

Prayers, the creed and other liturgical texts fit in well here, too. For Bible texts there are [elements of their own](handbook/bible), which know about verse numbers and translations.
