---
title: "Passer de Cantara 2 à Cantara 3"
description: "Ce que Cantara 3 reprend et ce qui a changé par rapport à la version précédente."
weight: 130
part: 5
---

## Ce qui se fait tout seul

Si Cantara 3 trouve des paramètres de Cantara 2 à son premier lancement, il s’y conforme et saute l’assistant. Sont repris :

- votre dossier de chants,
- les couleurs, la police, l’alignement, les marges et l’image de fond, sous forme de design « Cantara 2 »,
- la diapositive de titre, l’annonce, la ligne de métadonnées et les retours à la ligne, sous forme de paramètres de diapositives de chant « Cantara 2 ».

Une fenêtre montre ce qui a été trouvé. Le texte souligné et le texte barré n’existent plus dans Cantara 3.

> [!NOTE]
> Les paramètres ne sont repris qu’au premier lancement. Sous Linux, une version Flatpak ne trouve que les paramètres d’une autre version Flatpak. Dans les autres cas, ajoutez le dossier de chants à la main dans [Dépôts](handbook/repositories).

## Vos fichiers

Cantara 3 lit toujours les fichiers `.song` et ne les modifie pas de lui-même. Les deux versions peuvent utiliser le même dossier. Ne convertissez toutefois des chants en `.song.yml` que lorsque vous n’avez plus besoin de Cantara 2, car l’original est alors supprimé.

Les déroulés enregistrés dans Cantara 2 avec les extensions `.songtex` et `.json` s’ouvrent avec le bouton *Importer...* de la fenêtre de sélection.

## Ce qui a changé de nom ou de fonctionnement

| Cantara 2 | Cantara 3 |
|---|---|
| un dossier de chants | autant de [dépôts](handbook/repositories) que vous voulez |
| un style de présentation | plusieurs [designs](handbook/designs) et [paramètres de diapositives](handbook/song-slides) |
| `{author}` dans la ligne de métadonnées (selon la version) | `{{author}}` |
| `{%author%}Author: {author}{%end%}` (selon la version) | `{{#if author}}Author: {{author}}{{/if}}` |
| seconde fenêtre pour le pilotage | [console de présentation](handbook/presenting#console), aussi depuis le téléphone |
| des chants seulement | aussi des passages bibliques, images, PDF, fichiers PowerPoint, vidéos et textes Markdown |
