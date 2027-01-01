---
title: "Configurer des dépôts de chants"
linkTitle: "Dépôts de chants"
description: "Ajouter des dossiers, des recueils publics, GitHub et des archives ZIP comme dépôts."
weight: 30
part: 1
---

Cantara lit les chants et les autres fichiers dans des **dépôts**. Un dépôt peut être un dossier de votre ordinateur ou un recueil sur Internet. Vous pouvez en utiliser autant que vous voulez en même temps. Dans la fenêtre de sélection, tout leur contenu apparaît dans une liste commune.

Les dépôts se gèrent sous *Paramètres → Dépôts*.

{{< shot name="sources" alt="Paramètres, section des dépôts, avec quatre boutons encadrés" >}}
1. *Ajouter un dépôt distant* ajoute une archive ZIP par son adresse Internet.
2. *Ajouter des dépôts publics* montre des recueils tout prêts de chants du domaine public.
3. *Ajouter un dépôt GitHub* ajoute un recueil hébergé sur GitHub.
4. *Actualiser les dépôts* relit tous les dépôts et télécharge à nouveau les recueils distants.
{{< /shot >}}

L’application installée propose ici en plus le bouton *Ajouter un dossier*.

## Un dossier de votre ordinateur

Le plus simple est un dossier ordinaire. Cliquez sur *Ajouter un dossier* et choisissez-le. Cantara y trouve tous les fichiers lisibles, y compris dans les sous-dossiers jusqu’à six niveaux.

Cantara ne peut écrire que dans un dossier de ce type ou dans une bibliothèque d’un [serveur Cantara](handbook/server-use). Pour créer vos propres chants, il vous faut donc au moins un dépôt de cette sorte.

> [!TIP]
> Si le dossier se trouve dans un espace en ligne comme Nextcloud, tous les ordinateurs de votre Église disposent des mêmes chants.

## Recueils publics

Il existe actuellement deux recueils : des chants spirituels allemands, tirés pour la plupart des recueils Evangelisches Gesangbuch et Glaubenslieder, et des cantiques anglais. La liste est tenue séparément de l’application et peut s’allonger sans que vous ayez à mettre Cantara à jour.

Les chants qu’ils contiennent sont censés appartenir au domaine public. Les personnes qui tiennent chaque recueil en sont responsables. Vérifiez les droits avant de diffuser un chant.

## GitHub et archives ZIP

Pour un dépôt GitHub, saisissez `owner/name` (propriétaire et nom) ou l’adresse complète. S’il est privé, Cantara demande en plus un jeton d’accès personnel. S’il est public, laissez ce champ vide.

Pour une archive ZIP, son adresse suffit.

Ces deux types de dépôts sont enregistrés sur votre appareil et fonctionnent donc aussi sans Internet. Leurs fichiers ne peuvent pas être modifiés. Pour modifier un chant, copiez-le dans un dossier à vous, comme l’explique [Modifier des chants](handbook/songs#move).

## Fichiers reconnus par Cantara {#filetypes}

| Contenu | Extensions |
|---|---|
| Chants | `.song`, `.song.yml`, `.song.yaml`, `.ccli` (CCLI SongSelect), `.sng` (SongBeamer) |
| Images | `.png`, `.jpg`, `.jpeg` |
| Vidéos | `.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov` |
| Fichiers de présentation | `.pdf`, `.pptx`, `.ppsx`, `.pptm`, `.ppsm`, `.potx`, `.odp`, `.otp` |
| Markdown | `.md` |
| [Traductions de la Bible](handbook/bible) | `.bible.json`, `.osis`, `.osis.xml`, `.usfm`, `.sfm`, `_usfm.zip`, `.usfm.zip` |

Les fichiers de CCLI SongSelect se téléchargent en général avec l’extension `.txt`. Remplacez-la par `.ccli` pour que Cantara les trouve.

## Les symboles de la liste

À côté de chaque entrée, vous voyez où elle est enregistrée : sur cet appareil, dans le nuage ou aux deux endroits. Une clé de sol signale les chants avec partition. Si le même chant se trouve dans plusieurs dépôts, Cantara ne l’affiche qu’une fois, dans la mesure du possible.
