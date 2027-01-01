---
title: Viewing, creating and editing songs
linkTitle: Editing songs
description: The detail view, new songs from pasted text, notes, transposing and hymnal numbers.
weight: 60
part: 3
---

Songs are viewed and edited in the detail view. Open it with the *Detail View...* button at the bottom of the selection window. *Selection* takes you back.

{{< shot name="detail" alt="Detail view with notes and three buttons marked" >}}
1. *Edit* opens the editor.
2. *Add to Selection* adds the song to the running order.
3. *Export* creates a song sheet or another file from this song, see [Import and export](handbook/import-export#songsheet).
{{< /shot >}}

At the top you switch between *Text*, *Text with chords* and *Notation*, depending on what the song contains. The size of each can be adjusted.

### Text with chords {#chords}

{{< shot name="chords" alt="Song in the detail view with the chords above the syllables" >}}
1. *Text with chords* shows the chords exactly above the syllables on which they are played.
{{< /shot >}}

Cantara works out these places from the notes. A song therefore needs both chords and a melody. When you transpose it, the chords change along with it. You find the same display in the [presenter console](handbook/presenting#chords), in the [team view](handbook/network#teamview) and on the [slides](handbook/song-slides).

## Creating a new song {#new}

For this you need a folder of your own as a repository, or a library on a server.

1. In the detail view, click *New element* and choose *Song*.
2. Enter the title and choose where the song is stored.
3. Paste the lyrics if you already have them.
4. Under *What was found*, check how Cantara has understood the text, then click *Create*.

Cantara reads pasted text by these rules:

- A blank line separates the parts from each other.
- If a part begins with a number such as `2.` or with `Verse 2`, it is that verse.
- If it begins with `Refrain`, `Chorus` or `Bridge`, it is classified accordingly.
- Lines such as `Author: …` or `Copyright: …` before the first verse become details about the song.

```text
Amazing Grace
Author: John Newton

1. Amazing grace, how sweet the sound
that saved a wretch like me!

2. 'Twas grace that taught my heart to fear,
and grace my fears relieved;
```

Nothing is lost in the process. If something has been classified wrongly, change it in the editor afterwards.

> [!WARNING]
> Many newer songs are protected by copyright. Churches then need a license, for example from CCLI, to project or copy them.

## Editing a song

In the editor, you add verses, a refrain, a bridge and other parts, move or remove them, and add lyrics in further languages. Under *Orders*, you decide how the parts follow one another when the song is sung. Besides the default order, you can have alternatives with names of their own, such as a short version.

Songs in the `.song.yml` format can be edited in full. For older formats, Cantara offers *Convert to song.yml*. The original is deleted only once the conversion has succeeded. If anything would be lost, the song stays as it was.

If you leave a song without saving, Cantara asks what to do.

## Song details {#tags}

Author, composer, copyright and the like are called **tags** in Cantara. Below the existing ones, enter the name on the left and the value on the right, for example `composer` and `Johann Crüger`. These details can appear on the slides, see [Song slides](handbook/song-slides#meta).

### Numbers in hymnals

A tag beginning with `reference.` records the number in a hymnal:

| Tag | Hymnal | Search |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch (German Protestant hymnal) | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

The list of known hymnals is [maintained in public](https://github.com/CantaraProject/song-repository-directory) and open to additions. Hymnals in English are welcome too.

### Reconciling different names {#tag-mapping}

One collection calls the writer `author`, the next one `writer`. Under *Settings → Tag mapping*, you can have one name read as the other. The rule only fills gaps, so it never overwrites an existing value. The files themselves do not change.

## Transposing {#transpose}

In the notation view, the buttons next to *Key* move the song by one semitone at a time. At first this applies only to this view. If you tick *Always show like this*, Cantara remembers the key for this song. The file stays as it is.

For a single service, it is better to choose the key in the [running order](handbook/running-order#single). All permanently transposed songs are listed in the settings under *Notes*, where you can reset them.

## Jianpu, the Chinese numbered notation {#jianpu}

Jianpu (简谱) is switched on under *Settings → Notes*. It replaces the staff in the detail view, the console, the team view and on song sheets. The slides have a switch of their own in the [song slide settings](handbook/song-slides). This lets the projector show staff notation while a tablet shows numbers.

## Moving, copying, merging {#move}

In the *Repository* section, you move or copy an element to another writable repository or upload it to a server. Existing files are not overwritten.

If there are two differing versions of a song, *Compare* or *Bring together* places them side by side. For each difference, you take the version on the left, the one on the right, or both.
