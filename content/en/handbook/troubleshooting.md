---
title: When something does not work
linkTitle: Troubleshooting
description: Answers to common difficulties, where settings are stored, and the log.
weight: 150
part: 5
---

## Songs and files

### A song does not appear in the list

- Check the [file extension](handbook/repositories#filetypes). Files ending in `.txt` are not recognized.
- Under *Settings → Repositories*, click *Refresh repositories*.
- If the file is more than six subfolders deep, Cantara does not find it.
- On Android, Cantara needs permission to [access all files](handbook/installation#android).

### “New element” is missing or cannot be used

Cantara needs somewhere to write. Add a folder on your computer as a repository. Creating elements is not possible in the public browser version.

### A video stays black

The format is usually to blame. Convert the video to MP4 with H.264. If that does not help on Linux, your distribution is probably missing some GStreamer plugins. The AppImage includes them.

### There is no Bible translation

Cantara does not come with a Bible. [Add a translation](handbook/bible#add) under *Settings → Bible*.

### “Text with chords” is not offered

The chords are placed above the syllables according to the melody. If a song has no chords or no notes, this display is not available. Both can be added in the [`.song.yml`](handbook/song-format) format.

## Screens

### The slides appear on the wrong screen

In your operating system, set the display to “Extend” instead of “Duplicate”. Then assign the windows in the [screen settings](handbook/presenting#screens).

### The projector was connected only later

Click *Refresh* in the screen settings. If the presentation is already running, *Apply now* moves the window.

## Network

### A device cannot open the address

- Both devices must be on the same network. Guest Wi-Fi is often separate from the rest of the network.
- The address begins with `http://`, not `https://`.
- The computer's firewall has to let the port through, normally 8420.
- Some Wi-Fi routers prevent devices from reaching each other. The setting is often called “client isolation”.

### The console asks for a password you never set

Without a password, the console opens only at the exact address that Cantara displays. Set a password if you want to use a different address.

### Changes on the server cannot be saved

You may only have permission to read the library. Ask the person who administers the server. If your login has expired, log in again in the settings.

## Settings

### Where the settings are stored {#settings-folder}

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux with Flatpak | `~/.var/app/app.cantara.Cantara/config/cantara` |

The file is called `settings.json`. Quit Cantara before you copy it. Songs are not stored there but in your repositories.

### Cantara reports unreadable settings

Cantara then uses the settings from the last start without errors or, if there are none, the defaults. The damaged file is kept, and its name is given in the message. Your songs are not affected.

## The log

If an error persists, save the log with *Save the log…* under *Settings → About the program* and [report the problem](help).
