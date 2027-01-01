---
title: Wenn etwas nicht funktioniert
linkTitle: Fehlerbehebung
description: Antworten auf häufige Schwierigkeiten, Speicherort der Einstellungen und Protokoll.
weight: 150
part: 5
---

## Lieder und Dateien

### Ein Lied erscheint nicht in der Liste

- Prüfen Sie die [Dateiendung](handbook/repositories#dateiarten). Dateien mit `.txt` werden nicht erkannt.
- Klicken Sie unter *Einstellungen → Quellen* auf *Quellen aktualisieren*.
- Liegt die Datei tiefer als sechs Unterordner, findet Cantara sie nicht.
- Unter Android braucht Cantara die Erlaubnis zum [Zugriff auf alle Dateien](handbook/installation#android).

### „Neues Element“ fehlt oder ist nicht benutzbar

Cantara braucht einen Ort zum Schreiben. Fügen Sie einen Ordner auf Ihrem Computer als Quelle hinzu. In der öffentlichen Browser-Version ist das Anlegen nicht möglich.

### Ein Video bleibt schwarz

Meist liegt es am Format. Wandeln Sie das Video in MP4 mit H.264 um. Hilft das unter Linux nicht, fehlen vermutlich GStreamer-Erweiterungen Ihrer Distribution. Das AppImage bringt sie mit.

### Es ist keine Bibelübersetzung vorhanden

Cantara bringt keine Bibel mit. Fügen Sie unter *Einstellungen → Bibel* [eine Übersetzung hinzu](handbook/bible#add).

### „Text mit Akkorden“ wird nicht angeboten

Die Akkorde werden nach der Melodie über die Silben gesetzt. Fehlen dem Lied die Akkorde oder die Noten, gibt es diese Ansicht nicht. Beides lässt sich im Format [`.song.yml`](handbook/song-format) ergänzen.

## Bildschirme

### Die Folien erscheinen auf dem falschen Bildschirm

Stellen Sie im Betriebssystem „Anzeige erweitern“ statt „Duplizieren“ ein. Ordnen Sie danach die Fenster in den [Bildschirmeinstellungen](handbook/presenting#bildschirme) zu.

### Der Beamer wurde erst später angeschlossen

Klicken Sie in den Bildschirmeinstellungen auf *Aktualisieren*. Läuft die Präsentation schon, verschiebt *Jetzt übernehmen* das Fenster.

## Netzwerk

### Ein Gerät kann die Adresse nicht öffnen

- Beide Geräte müssen im selben Netzwerk sein. Ein Gäste-WLAN ist häufig vom übrigen Netz getrennt.
- Die Adresse beginnt mit `http://`, nicht mit `https://`.
- Die Firewall des Computers muss den Port durchlassen, normalerweise 8420.
- Manche WLAN-Router verhindern, dass Geräte einander erreichen. Die Einstellung heißt oft „Client-Isolation“.

### Die Konsole verlangt ein Passwort, das Sie nicht gesetzt haben

Ohne Passwort öffnet sich die Konsole nur unter genau der Adresse, die Cantara anzeigt. Setzen Sie ein Passwort, wenn Sie eine andere Adresse verwenden möchten.

### Änderungen auf dem Server lassen sich nicht speichern

Vielleicht dürfen Sie die Bibliothek nur lesen. Fragen Sie die Person, die den Server verwaltet. Ist Ihre Anmeldung abgelaufen, melden Sie sich in den Einstellungen erneut an.

## Einstellungen

### Wo die Einstellungen liegen {#speicherort}

| System | Ordner |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux mit Flatpak | `~/.var/app/app.cantara.Cantara/config/cantara` |

Die Datei heißt `settings.json`. Beenden Sie Cantara, bevor Sie sie kopieren. Lieder liegen nicht dort, sondern in Ihren Quellen.

### Cantara meldet unlesbare Einstellungen

Cantara verwendet dann den Stand des letzten fehlerfreien Starts oder, wenn es keinen gibt, die Standardwerte. Die beschädigte Datei wird aufbewahrt, ihr Name steht in der Meldung. Ihre Lieder sind nicht betroffen.

## Das Protokoll

Bleibt ein Fehler bestehen, speichern Sie unter *Einstellungen → Über das Programm* mit *Protokoll speichern…* die Aufzeichnungen und [melden Sie das Problem](help).
