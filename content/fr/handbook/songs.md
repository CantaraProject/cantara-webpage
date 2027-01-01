---
title: "Voir, créer et modifier des chants"
linkTitle: "Modifier des chants"
description: "La vue détaillée, de nouveaux chants à partir d’un texte collé, partitions, transposition et numéros de recueil."
weight: 60
part: 3
---

Les chants se consultent et se modifient dans la vue détaillée. Elle s’ouvre avec le bouton *Vue détaillée...*, en bas de la fenêtre de sélection. *Sélection* vous ramène en arrière.

{{< shot name="detail" alt="Vue détaillée avec partition et trois boutons encadrés" >}}
1. *Modifier* ouvre l’éditeur.
2. *Ajouter à la sélection* ajoute le chant au déroulé.
3. *Exporter* crée une feuille de chant ou un autre fichier, voir [Importer et exporter](handbook/import-export#songsheet).
{{< /shot >}}

En haut, vous passez de *Texte* à *Texte avec accords* et à *Partition*, selon ce que contient le chant. La taille de chaque vue est réglable.

### Texte avec accords {#chords}

{{< shot name="chords" alt="Chant dans la vue détaillée, avec les accords au-dessus des syllabes" >}}
1. *Texte avec accords* affiche les accords exactement au-dessus des syllabes sur lesquelles ils sont joués.
{{< /shot >}}

Cantara calcule ces emplacements à partir des notes. Un chant a donc besoin d’accords et d’une mélodie. Quand vous le transposez, les accords changent aussi. La même vue existe dans la [console de présentation](handbook/presenting#chords), dans la [vue d’équipe](handbook/network#teamview) et sur les [diapositives](handbook/song-slides).

## Créer un nouveau chant {#new}

Il vous faut pour cela un dossier à vous comme dépôt, ou une bibliothèque sur un serveur.

1. Dans la vue détaillée, cliquez sur *Nouvel élément* et choisissez *Chant*.
2. Saisissez le titre et choisissez l’endroit où le chant est enregistré.
3. Collez les paroles si vous les avez déjà.
4. Sous *Ce qui a été trouvé*, vérifiez comment Cantara a compris le texte, puis cliquez sur *Créer*.

Cantara interprète le texte collé selon ces règles :

- Une ligne vide sépare les parties.
- Si une partie commence par un numéro comme `2.` ou par `Verse 2`, c’est cette strophe.
- Si elle commence par `Refrain`, `Chorus` ou `Bridge`, elle est classée comme telle. Cantara ne reconnaît ces mots qu’en anglais et en allemand.
- Les lignes comme `Author: …` ou `Copyright: …` avant la première strophe deviennent des informations du chant.

```text
Amazing Grace
Author: John Newton

1. Amazing grace, how sweet the sound
that saved a wretch like me!

2. 'Twas grace that taught my heart to fear,
and grace my fears relieved;
```

Rien ne se perd. Si quelque chose a été mal classé, corrigez-le ensuite dans l’éditeur.

> [!WARNING]
> Beaucoup de chants récents sont protégés par le droit d’auteur. Les Églises ont alors besoin d’une licence, par exemple de CCLI, pour les projeter ou les copier.

## Modifier un chant

Dans l’éditeur, vous ajoutez des strophes, un refrain, un pont et d’autres parties, vous les déplacez ou les retirez, et vous ajoutez des paroles dans d’autres langues. Sous *Ordres*, vous fixez la succession des parties pendant le chant. En plus de l’ordre par défaut, il peut y avoir des variantes portant leur propre nom, par exemple une version courte.

Les chants au format `.song.yml` sont entièrement modifiables. Pour les formats plus anciens, Cantara propose *Convertir en song.yml*. L’original n’est supprimé qu’une fois la conversion réussie. Si quelque chose devait se perdre, le chant reste tel quel.

Si vous quittez un chant sans l’enregistrer, Cantara vous demande que faire.

## Informations sur le chant {#tags}

L’auteur, le compositeur, les droits et les données semblables s’appellent des **étiquettes** dans Cantara. Sous celles qui existent déjà, saisissez le nom à gauche et la valeur à droite, par exemple `composer` et `Johann Crüger`. Ces informations peuvent apparaître sur les diapositives, voir [Diapositives de chant](handbook/song-slides#meta).

### Numéros dans les recueils

Une étiquette qui commence par `reference.` note le numéro dans un recueil :

| Étiquette | Recueil | Recherche |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch (recueil protestant allemand) | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

La liste des recueils connus est [tenue publiquement](https://github.com/CantaraProject/song-repository-directory) et peut en accueillir de nouveaux, y compris en français.

### Harmoniser des noms différents {#tag-mapping}

Dans un recueil, l’auteur s’appelle `author`, dans le suivant `writer`. Sous *Paramètres → Correspondance des balises*, vous pouvez faire lire un nom comme l’autre. La règle ne fait que combler des lacunes, elle ne remplace donc jamais une donnée existante. Les fichiers ne changent pas.

## Transposer {#transpose}

Dans la vue de la partition, les boutons à côté de *Tonalité* déplacent le chant d’un demi-ton à la fois. Cela ne vaut d’abord que pour cette vue. Si vous cochez *Toujours afficher ainsi*, Cantara retient la tonalité de ce chant. Le fichier n’est pas modifié.

Pour un seul culte, il vaut mieux choisir la tonalité dans le [déroulé](handbook/running-order#single). Tous les chants transposés durablement sont énumérés dans les paramètres, sous *Partitions*, où l’on peut les rétablir.

## Jianpu, la notation chiffrée chinoise {#jianpu}

Le jianpu (简谱) s’active sous *Paramètres → Partitions*. Il remplace la portée dans la vue détaillée, la console, la vue d’équipe et les feuilles imprimées. Les diapositives ont leur propre interrupteur dans les [paramètres des diapositives de chant](handbook/song-slides). Le projecteur peut ainsi afficher la portée et une tablette les chiffres.

## Déplacer, copier, réunir {#move}

Dans la section *Dépôt*, vous déplacez ou copiez un élément vers un autre dépôt où l’on peut écrire, ou vous l’envoyez sur un serveur. Les fichiers existants ne sont pas remplacés.

S’il existe deux versions différentes d’un chant, *Comparer* ou *Réunir* les affiche côte à côte. Pour chaque différence, vous choisissez la version de gauche, celle de droite ou les deux.
