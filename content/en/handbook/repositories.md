---
title: Setting up song repositories
linkTitle: Song repositories
description: Add folders, public collections, GitHub and ZIP archives as repositories.
weight: 30
part: 1
---

Cantara reads songs and other files from **repositories**. A repository can be a folder on your computer or a collection on the internet. You can use as many as you like side by side. In the selection window, their contents appear in one common list.

You manage them under *Settings → Repositories*.

{{< shot name="sources" alt="Settings, Repositories section, with four buttons marked" >}}
1. *Add Remote Repository* adds a ZIP archive by its internet address.
2. *Add public repositories* shows ready-made collections of songs in the public domain.
3. *Add GitHub Repository* adds a collection from GitHub.
4. *Refresh repositories* reads all repositories again and downloads remote collections afresh.
{{< /shot >}}

The installed program also has *Add Folder* here.

## A folder on your computer

The simplest choice is an ordinary folder. Click *Add Folder* and select it. Cantara finds every readable file in it, including those in subfolders up to six levels deep.

Cantara can only write to a folder like this or to a library on a [Cantara server](handbook/server-use). To create songs of your own, you therefore need at least one repository of this kind.

> [!TIP]
> If the folder is in cloud storage such as Nextcloud, all the computers in your church have the same songs.

## Public collections

There are currently two collections: sacred songs in German, mostly from the hymnals Evangelisches Gesangbuch and Glaubenslieder, and English hymns. The list is maintained separately from the program and can grow without your having to update Cantara.

The songs in them are meant to be in the public domain. The maintainers of each collection are responsible for this. Check the rights before you distribute a song.

## GitHub and ZIP archives

For a GitHub repository, enter `owner/name` or the full address. For a private repository, Cantara also asks for a personal access token. Leave this field empty for public ones.

For a ZIP archive, the address of the file is enough.

Both kinds are stored on your device and therefore also work without the internet. You cannot change their files. To edit a song, copy it into a folder of your own, as described under [Editing songs](handbook/songs#move).

## Files Cantara recognizes {#filetypes}

| Content | File extensions |
|---|---|
| Songs | `.song`, `.song.yml`, `.song.yaml`, `.ccli` (CCLI SongSelect), `.sng` (SongBeamer) |
| Pictures | `.png`, `.jpg`, `.jpeg` |
| Videos | `.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov` |
| Presentation files | `.pdf`, `.pptx`, `.ppsx`, `.pptm`, `.ppsm`, `.potx`, `.odp`, `.otp` |
| Markdown | `.md` |
| [Bible translations](handbook/bible) | `.bible.json`, `.osis`, `.osis.xml`, `.usfm`, `.sfm`, `_usfm.zip`, `.usfm.zip` |

Files from CCLI SongSelect are often downloaded with the extension `.txt`. Rename them to `.ccli` so that Cantara finds them.

## The symbols in the list

Next to each entry you see where it is stored: on this device, in the cloud, or in both places. A clef marks songs with notes. If the same song is in several repositories, Cantara shows it only once where possible.
