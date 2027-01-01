---
title: "Quand quelque chose ne marche pas"
linkTitle: "Dépannage"
description: "Réponses aux difficultés fréquentes, emplacement des paramètres et journal."
weight: 150
part: 5
---

## Chants et fichiers

### Un chant n’apparaît pas dans la liste

- Vérifiez l’[extension du fichier](handbook/repositories#filetypes). Les fichiers `.txt` ne sont pas reconnus.
- Cliquez sur *Actualiser les dépôts* sous *Paramètres → Dépôts*.
- Si le fichier est à plus de six sous-dossiers de profondeur, Cantara ne le trouve pas.
- Sous Android, Cantara a besoin de l’autorisation d’[accéder à tous les fichiers](handbook/installation#android).

### « Nouvel élément » manque ou ne peut pas être utilisé

Cantara a besoin d’un endroit où écrire. Ajoutez un dossier de votre ordinateur comme dépôt. La version publique pour navigateur ne permet pas de créer des éléments.

### Une vidéo reste noire

Cela vient le plus souvent du format. Convertissez la vidéo en MP4 avec H.264. Si cela ne suffit pas sous Linux, il manque sans doute des modules GStreamer dans votre distribution. L’AppImage les contient.

### Aucune traduction de la Bible n’est disponible

Cantara est livré sans Bible. [Ajoutez une traduction](handbook/bible#add) sous *Paramètres → Bible*.

### « Texte avec accords » n’est pas proposé

Les accords sont placés au-dessus des syllabes d’après la mélodie. S’il manque au chant les accords ou les notes, cette vue n’existe pas. Les deux peuvent être ajoutés au format [`.song.yml`](handbook/song-format).

## Écrans

### Les diapositives apparaissent sur le mauvais écran

Réglez le système d’exploitation pour « étendre » l’affichage au lieu de le « dupliquer ». Attribuez ensuite les fenêtres dans les [paramètres d’écran](handbook/presenting#screens).

### Le projecteur n’a été branché qu’après coup

Cliquez sur *Actualiser* dans les paramètres d’écran. Si la présentation est déjà en cours, *Appliquer maintenant* déplace la fenêtre.

## Réseau

### Un appareil ne peut pas ouvrir l’adresse

- Les deux appareils doivent être sur le même réseau. Un Wi-Fi pour invités est souvent séparé du reste.
- L’adresse commence par `http://`, et non par `https://`.
- Le pare-feu de l’ordinateur doit autoriser le port, normalement le 8420.
- Certains routeurs Wi-Fi empêchent les appareils de communiquer entre eux. L’option s’appelle souvent « isolation des clients ».

### La console demande un mot de passe que vous n’avez pas défini

Sans mot de passe, la console ne s’ouvre qu’à l’adresse exacte affichée par Cantara. Définissez un mot de passe si vous voulez utiliser une autre adresse.

### Les modifications ne s’enregistrent pas sur le serveur

Vous n’avez peut-être que le droit de lire la bibliothèque. Demandez à la personne qui administre le serveur. Si votre session a expiré, reconnectez-vous dans les paramètres.

## Paramètres

### Où se trouvent les paramètres {#settings-folder}

| Système | Dossier |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux avec Flatpak | `~/.var/app/app.cantara.Cantara/config/cantara` |

Le fichier s’appelle `settings.json`. Fermez Cantara avant de le copier. Les chants ne s’y trouvent pas : ils sont dans vos dépôts.

### Cantara signale qu’il ne peut pas lire les paramètres

Cantara utilise alors l’état du dernier lancement sans erreur ou, s’il n’y en a pas, les valeurs par défaut. Le fichier endommagé est conservé, et son nom figure dans le message. Vos chants ne sont pas concernés.

## Le journal

Si une erreur persiste, enregistrez le journal avec *Enregistrer le journal…* sous *Paramètres → À propos du programme* et [signalez le problème](help).
