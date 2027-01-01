---
title: Import and export
description: Save running orders, export to PowerPoint and PDF, print song sheets and bring in files.
weight: 90
part: 3
---

Both buttons are at the bottom of the selection window.

{{< shot name="import-export" alt="Bottom bar with Import and Export" >}}
1. *Import...* opens running orders, designs and individual files.
2. *Export...* saves the current running order in the format you need.
{{< /shot >}}

## Saving and exporting a running order {#export}

{{< shot name="export" alt="Export dialog with the categories marked" >}}
1. Choose the kind of export on the left.
2. *Save as file...* writes the file.
{{< /shot >}}

| Category | Result | Suitable for |
|---|---|---|
| Cantara selection | `.cantara.zip` with all files, designs and settings | saving, backing up, passing on |
| Markup text | lyrics as plain text, Markdown, Telegram format or from your own template | service sheets and messages |
| Notation | notes as LilyPond or ABC files, one per song | music engraving programs |
| PowerPoint | `.pptx` in the chosen design | presenting without Cantara |
| PDF | one page per slide, only in the installed program | printing and sending |

**Cantara selection** is the right format if you prepare on Saturday and present on Sunday. The file contains everything it needs and opens on any computer with Cantara 3. For Cantara 2, the same dialog offers the formats `.songtex` and `.json`, which hold songs only.

The **PowerPoint** export takes over slides from existing `.pptx` files together with their animations. If they have a different page format or come from an `.odp` file, they are inserted as pictures.

Chords above the text appear neither in the PowerPoint export nor in the PDF of the slides, which contain the text only. Bible passages are saved with their wording. They can therefore be shown on a computer that does not have the translation.

### Your own text templates

With *Custom template (Handlebars)*, you decide on the form of the text yourself:

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## Printing a song sheet {#songsheet}

Open the song in the [detail view](handbook/songs) and click *Export*.

{{< shot name="detail-export" alt="Dialog for exporting a single song" >}}{{< /shot >}}

*PDF with notes* and *PDF without notes* create pages ready for printing. You can choose the page size, the orientation and the size of the notes. The key is the one in which you are currently viewing the song. If LilyPond is installed on your computer, Cantara also offers *PDF by LilyPond*. *Source file* gives you the file unchanged.

## Importing {#import}

*Import...* and dragging a file into the window lead to the same result. Cantara works out for itself what the file contains.

### Opening a running order

Before opening it, Cantara shows what is in the file: how many elements you already have, how many are new and which ones are missing. You then decide:

- **Add the missing elements to my repositories** stores new songs and files permanently in a folder of your choice. *Only for this session* leaves your collection untouched.
- **Add the presentation designs and song slide settings as well** adds them to your own list. Even without this step, the running order looks the way its author designed it.

Existing files are not overwritten.

### Bringing in individual files

For songs, pictures and other files, Cantara asks whether they should be added to a collection. If you say no, they belong only to the current running order.

In the detail view, *New element* does the job as well. Under *Existing files*, you select several files at once. Cantara copies them, and the originals stay where they are.

### From other programs

- **CCLI SongSelect:** Download the text file, change the extension to `.ccli` and put it in your song folder.
- **SongBeamer:** Cantara reads `.sng` files directly. Copy them into your song folder.
- **Lyrics from the internet:** Paste them as described under [Creating a new song](handbook/songs#new).
