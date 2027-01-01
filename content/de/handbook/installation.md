---
title: Installation
description: Cantara unter Windows, macOS, Linux und Android installieren oder im Browser nutzen.
weight: 20
part: 1
---

Alle Pakete finden Sie auf der [Release-Seite](https://github.com/CantaraProject/Cantara/releases). Welche Datei zu Ihrem System passt, zeigt die Übersicht unter [Herunterladen](download).

## Windows

Cantara läuft unter Windows 10 und 11.

1. Laden Sie die Datei herunter, die auf `windows-x64-setup.exe` endet.
2. Öffnen Sie sie und folgen Sie dem Installationsprogramm.
3. Starten Sie Cantara über das Startmenü.

Cantara zeichnet seine Oberfläche mit der Komponente WebView2 von Microsoft. Auf den meisten Computern ist sie vorhanden. Fehlt sie, lädt das Installationsprogramm sie nach und braucht dafür Internet. Für einen Computer ohne Internetzugang nehmen Sie die größere Datei mit dem Zusatz `with-webview2`, in der alles enthalten ist.

## macOS

Sie brauchen macOS 11 oder neuer. Für Macs mit Apple-Prozessor ist die Datei mit `arm64` bestimmt, für Intel-Macs die mit `x86_64`.

1. Öffnen Sie die `.dmg`-Datei und ziehen Sie Cantara in den Ordner *Programme*.
2. Weigert sich macOS beim ersten Start, das Programm zu öffnen, klicken Sie es mit der rechten Maustaste an und wählen Sie *Öffnen*.

Hilft das nicht, entfernt dieser Befehl im Terminal die Sperre:

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

Die Pakete sind für Computer mit x86-64-Prozessor gebaut.

### Debian und Ubuntu

Das `.deb`-Paket passt zu Debian ab Version 12 und Ubuntu ab 22.04. Führen Sie im Ordner mit der heruntergeladenen Datei aus:

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

Das AppImage läuft auf den meisten anderen Distributionen, sofern sie glibc 2.35 oder neuer mitbringen. Machen Sie die Datei ausführbar und starten Sie sie:

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

Die benötigte GNOME-Laufzeitumgebung wird dabei von Flathub geladen.

## Android

Cantara läuft ab Android 7 auf Telefonen und Tablets.

1. Öffnen Sie die `.apk`-Datei auf dem Gerät. Android fragt, ob Sie Apps aus dieser Quelle zulassen möchten.
2. Cantara bittet beim Start um Zugriff auf Ihre Dateien. Tippen Sie auf *Zugriff erlauben* und schalten Sie in den Android-Einstellungen *Zugriff zum Verwalten aller Dateien erlauben* ein. Ohne diese Erlaubnis sieht Cantara zwar Ihre Ordner, aber nicht die Lieder darin.

Auf den Beamer gelangen die Folien bei Android über das Netzwerk: Der Computer am Beamer öffnet eine Adresse, die Cantara anzeigt. Wie das geht, steht unter [Andere Geräte im Netzwerk](handbook/network#zum-ansehen).

Lässt sich eine neue Version nicht über die alte installieren, müssen Sie die alte zuvor deinstallieren. Exportieren Sie vorher, was Sie an Designs und Abläufen behalten möchten.

## Im Browser {#browser}

Die [Browser-Version](https://cantaraproject.github.io/Cantara/) braucht keine Installation und bringt gemeinfreie Lieder mit. Die Präsentation öffnet sich in einem neuen Tab. Erscheint er nicht, hat Ihr Browser vermutlich ein Pop-up blockiert.

Gegenüber dem installierten Programm gelten diese Einschränkungen:

- Sie kann keine Ordner auf Ihrem Computer lesen und dort nichts speichern. Exportierte Dateien landen bei Ihren Downloads.
- Das Zeigen und Steuern im lokalen Netzwerk fehlt.
- Ein Ablauf lässt sich nicht als PDF exportieren.
- Das Hinzufügen von GitHub-Verzeichnissen kann scheitern, weil Browser den Abruf von GitHub nicht immer zulassen.
- Eine Bibelübersetzung von eBible.org laden Sie zuerst herunter und fügen die Datei dann [von Hand hinzu](handbook/bible#add).

Die Browser-Version, die ein [Cantara-Server](handbook/server-use) ausliefert, kann mehr. Sie arbeitet mit den Bibliotheken dieses Servers und speichert Änderungen dort.

## Sprache der Oberfläche {#sprache}

Cantara richtet sich nach der Sprache Ihres Systems. Eine andere wählen Sie unter *Einstellungen → Benutzeroberfläche*. Die Änderung gilt sofort und betrifft Ihre Lieder nicht.

An derselben Stelle bestimmen Sie mit *Standardansicht*, ob Cantara mit dem Auswahlfenster oder mit der Detailansicht beginnt. Wer Cantara vor allem zum Nachschlagen von Liedern benutzt, spart sich so einen Klick.

## Selbst kompilieren

Wer Cantara aus dem Quellcode bauen möchte, braucht eine aktuelle Rust-Version:

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

Weitere Voraussetzungen nennt die [README im Quellcode](https://github.com/CantaraProject/Cantara#installation).
