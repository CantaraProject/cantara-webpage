---
title: Installation
description: Install Cantara on Windows, macOS, Linux and Android, or use it in the browser.
weight: 20
part: 1
---

All packages are on the [releases page](https://github.com/CantaraProject/Cantara/releases). The overview under [Download](download) shows which file suits your system.

## Windows

Cantara runs on Windows 10 and 11.

1. Download the file whose name ends in `windows-x64-setup.exe`.
2. Open it and follow the installer.
3. Start Cantara from the Start menu.

Cantara draws its interface with Microsoft's WebView2 component, which most computers already have. If it is missing, the installer downloads it and needs an internet connection to do so. For a computer without internet access, take the larger file with `with-webview2` in its name, which contains everything.

## macOS

You need macOS 11 or later. The file with `arm64` is for Macs with an Apple processor, the one with `x86_64` for Intel Macs.

1. Open the `.dmg` file and drag Cantara into the *Applications* folder.
2. If macOS refuses to open the program the first time, right-click it and choose *Open*.

If that does not help, this command in the Terminal removes the block:

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

The packages are built for computers with an x86-64 processor.

### Debian and Ubuntu

The `.deb` package is for Debian 12 or later and Ubuntu 22.04 or later. In the folder with the downloaded file, run:

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

The AppImage runs on most other distributions, provided they have glibc 2.35 or later. Make the file executable and start it:

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

This also downloads the GNOME runtime it needs from Flathub.

## Android

Cantara runs on phones and tablets with Android 7 or later.

1. Open the `.apk` file on the device. Android asks whether you want to allow apps from this source.
2. When it starts, Cantara asks for access to your files. Tap *Allow access* and switch on *Allow access to manage all files* in the Android settings. Without this permission, Cantara sees your folders but not the songs in them.

On Android, the slides reach the projector over the network: the computer at the projector opens an address that Cantara displays. [Other devices on the network](handbook/network#watching) explains how.

If a new version cannot be installed over the old one, you have to uninstall the old one first. Before you do, export any designs and running orders you want to keep.

## In the browser {#browser}

The [browser version](https://cantaraproject.github.io/Cantara/) needs no installation and comes with songs in the public domain. The presentation opens in a new tab. If it does not appear, your browser has probably blocked a pop-up.

Compared with the installed program, these limits apply:

- It cannot read folders on your computer or save anything there. Exported files go to your downloads.
- Showing and controlling presentations on the local network is not available.
- A running order cannot be exported as a PDF.
- Adding GitHub repositories may fail, because browsers do not always allow the download from GitHub.
- You first download a Bible translation from eBible.org and then [add the file by hand](handbook/bible#add).

The browser version provided by a [Cantara server](handbook/server-use) can do more. It works with the libraries on that server and saves changes there.

## Language of the interface {#language}

Cantara uses the language of your system. To choose another one, open *Settings → User interface*. The change takes effect at once and does not affect your songs.

In the same place, *Default view* decides whether Cantara opens with the selection window or the detail view. If you mainly use Cantara to look up songs, this saves you a click.

## Building it yourself

To build Cantara from source, you need a current version of Rust:

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

The [README in the source code](https://github.com/CantaraProject/Cantara#installation) lists further requirements.
