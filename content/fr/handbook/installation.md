---
title: "Installation"
description: "Installer Cantara sous Windows, macOS, Linux et Android, ou l’utiliser dans le navigateur."
weight: 20
part: 1
---

Tous les paquets se trouvent sur la [page des versions](https://github.com/CantaraProject/Cantara/releases). La liste de la page [Télécharger](download) indique le fichier qui convient à votre système.

## Windows

Cantara fonctionne sous Windows 10 et 11.

1. Téléchargez le fichier qui se termine par `windows-x64-setup.exe`.
2. Ouvrez-le et suivez les indications du programme d’installation.
3. Lancez Cantara depuis le menu Démarrer.

Cantara affiche son interface à l’aide du composant WebView2 de Microsoft, déjà présent sur la plupart des ordinateurs. S’il manque, le programme d’installation le télécharge, ce qui nécessite Internet. Pour un ordinateur sans connexion, choisissez le fichier plus volumineux dont le nom contient `with-webview2` : il contient tout.

## macOS

Il vous faut macOS 11 ou ultérieur. Le fichier avec `arm64` est destiné aux Mac à processeur Apple, celui avec `x86_64` aux Mac à processeur Intel.

1. Ouvrez le fichier `.dmg` et faites glisser Cantara dans le dossier *Applications*.
2. Si macOS refuse d’ouvrir le programme la première fois, faites un clic droit dessus et choisissez *Ouvrir*.

Si cela ne suffit pas, cette commande lève le blocage dans le Terminal :

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

Les paquets sont destinés aux ordinateurs à processeur x86-64.

### Debian et Ubuntu

Le paquet `.deb` convient à Debian 12 ou ultérieur et à Ubuntu 22.04 ou ultérieur. Dans le dossier du fichier téléchargé, exécutez :

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

L’AppImage fonctionne sur la plupart des autres distributions, à condition qu’elles disposent de la glibc 2.35 ou ultérieure. Rendez le fichier exécutable et lancez-le :

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

L’environnement GNOME nécessaire est alors téléchargé lui aussi depuis Flathub.

## Android

Cantara fonctionne sur les téléphones et les tablettes sous Android 7 ou ultérieur.

1. Ouvrez le fichier `.apk` sur l’appareil. Android vous demande si vous autorisez les applications de cette source.
2. Au lancement, Cantara demande l’accès à vos fichiers. Touchez *Autoriser l'accès* et activez dans les paramètres d’Android l’autorisation de gérer tous les fichiers. Sans elle, Cantara voit vos dossiers, mais pas les chants qu’ils contiennent.

Sous Android, les diapositives parviennent au projecteur par le réseau : l’ordinateur relié au projecteur ouvre une adresse que Cantara vous indique. L’explication se trouve dans [Autres appareils du réseau](handbook/network#watching).

Si une nouvelle version ne peut pas s’installer par-dessus l’ancienne, il faut d’abord désinstaller celle-ci. Exportez auparavant les designs et les déroulés que vous voulez garder.

## Dans le navigateur {#browser}

La [version pour navigateur](https://cantaraproject.github.io/Cantara/) ne demande aucune installation et contient des chants du domaine public. La présentation s’ouvre dans un nouvel onglet. S’il n’apparaît pas, votre navigateur a probablement bloqué une fenêtre pop-up.

Par rapport à l’application installée, elle a les limites suivantes :

- Elle ne peut ni lire les dossiers de votre ordinateur ni y enregistrer quoi que ce soit. Les fichiers exportés arrivent dans vos téléchargements.
- Elle ne permet ni d’afficher ni de piloter des présentations sur le réseau local.
- Elle ne peut pas exporter un déroulé au format PDF.
- L’ajout de dépôts GitHub peut échouer, car les navigateurs n’autorisent pas toujours le téléchargement depuis GitHub.
- Une traduction de la Bible provenant d’eBible.org se télécharge d’abord, puis [s’ajoute à la main](handbook/bible#add).

La version pour navigateur proposée par un [serveur Cantara](handbook/server-use) en fait davantage : elle travaille avec les bibliothèques de ce serveur et y enregistre les modifications.

## Langue de l’interface {#language}

Cantara utilise la langue de votre système. Pour en choisir une autre, ouvrez *Paramètres → Interface utilisateur*. Le changement prend effet aussitôt et ne concerne pas vos chants.

Au même endroit, *Vue par défaut* détermine si Cantara s’ouvre sur la fenêtre de sélection ou sur la vue détaillée. Qui utilise surtout Cantara pour consulter des chants s’épargne ainsi un clic.

## Compiler soi-même

Pour compiler Cantara à partir du code source, il vous faut une version récente de Rust :

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

Le [README du code source](https://github.com/CantaraProject/Cantara#installation) indique les autres prérequis.
