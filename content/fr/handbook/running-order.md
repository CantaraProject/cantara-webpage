---
title: "Préparer le déroulé"
linkTitle: "Le déroulé"
description: "Chercher des chants, ajouter des images, des vidéos, des PDF et des fichiers PowerPoint, et régler chaque élément séparément."
weight: 40
part: 2
---

La fenêtre de sélection comporte trois zones : la bibliothèque à gauche, le déroulé au centre et les options de présentation à droite. Sur un écran étroit, elles sont côte à côte et l’on passe de l’une à l’autre en balayant du doigt.

## Rechercher {#search}

Inutile de cliquer d’abord dans le champ de recherche. Commencez simplement à taper.

{{< shot name="search" alt="Recherche de « sweet the sound » avec les résultats" >}}
1. La recherche porte sur les titres, les paroles, les fichiers PDF et les textes Markdown. De petites fautes de frappe dans le titre ne gênent pas.
2. Ici, un vers mène au chant voulu. Les numéros de recueil sont trouvés eux aussi, s’ils sont [notés dans le chant](handbook/songs#tags).
{{< /shot >}}

Avec <kbd>↓</kbd> et <kbd>↑</kbd>, vous parcourez les résultats, et <kbd>Entrée</kbd> ajoute celui qui est marqué. <kbd>Alt</kbd> avec un chiffre prend le résultat portant ce numéro, et <kbd>Échap</kbd> vide le champ.

Dans le même champ, vous pouvez aussi saisir l’adresse d’une présentation qui tourne sur un autre ordinateur. Cantara propose alors de la rejoindre, voir [Autres appareils du réseau](handbook/network#remote).

## Les types de contenu

Les symboles du bord gauche permettent de passer des chants aux images, vidéos, fichiers de présentation, textes Markdown et à la Bible. Presque tout s’ajoute de la même façon, d’un clic. Pour la Bible seulement, vous choisissez d’abord le passage, voir [Passages bibliques](handbook/bible).

Les fichiers qui ne sont dans aucun dépôt se glissent depuis le gestionnaire de fichiers dans la fenêtre. Ils n’appartiennent alors qu’au déroulé actuel et disparaissent à la fermeture de Cantara. Pour les conserver, utilisez [*Importer...*](handbook/import-export#import).

Un clic droit sur un élément permet de l’ouvrir dans la vue détaillée ou de voir des informations sur le fichier.

## Régler toute la présentation

{{< shot name="general" alt="Zone générale avec le choix du design, les vues et la vue d’équipe encadrés" >}}
1. Sous *Général*, vous choisissez le [design](handbook/designs) et les [paramètres de diapositives](handbook/song-slides) pour tous les éléments.
2. *Modifier les vues…* détermine ce qui s’affiche sur quels écrans et à quelles adresses. Le chapitre [Autres appareils du réseau](handbook/network#views) l’explique.
3. *Ouvrir la vue d'équipe* montre la partition et les paroles de tous les éléments, également pour répéter avant la présentation.
{{< /shot >}}

## Régler un seul élément {#single}

Cliquez sur un élément du déroulé. La zone *Spécifique* montre alors ce que vous pouvez régler pour lui seul.

{{< shot name="song-options" alt="Zone des réglages particuliers avec les strophes d’un chant" >}}
1. Tout ce qui figure sous *Spécifique* ne vaut que pour l’élément marqué, à cet endroit du déroulé.
2. Sous *Ordre* figurent les parties du chant telles qu’elles sont chantées. Faites glisser une partie à un autre endroit, dupliquez-la ou retirez-la.
{{< /shot >}}

Les parties retirées figurent en dessous, sous *Hors de l'ordre*, et peuvent être reprises de là. Si un chant a plusieurs ordres enregistrés, choisissez-en un au-dessus de la liste.

Pour les chants, il y a en plus :

- **Langues :** quelles langues d’un chant multilingue apparaissent, et dans quel ordre.
- **Texte et notes :** le texte seul, *Texte avec accords*, la partition ou la partition avec les accords. Seul ce que contient le chant est proposé. Sans partition, le texte s’affiche.
- **Tonalité :** plus haut ou plus bas, par demi-tons.

Pour tous les éléments, vous pouvez régler :

- **Design de présentation :** L’option *Par défaut* reprend le choix fait sous *Général*.
- **Transition entre diapositives :** fondu, glissement, zoom ou morphose, où une diapositive se transforme en la suivante.
- **Avancer automatiquement :** Indiquez le nombre de secondes par diapositive et si, après la dernière, l’élément suivant prend le relais ou si l’élément actuel recommence. Avec une image par annonce, vous obtenez une boucle continue avant le culte.

Vous trouverez un exemple détaillé d’une telle boucle sous [Un culte complet](handbook/scenarios#service).

## Fichiers de présentation : PDF, PowerPoint et LibreOffice {#powerpoint}

Les fichiers PDF et les présentations se trouvent ensemble dans la liste *Fichiers de présentation*. Pour le déroulé, peu importe le format d’une prédication : on clique dessus, elle apparaît diapositive par diapositive et se règle de la même façon.

### PDF

Chaque page devient une diapositive. Pour n’en montrer qu’une partie, indiquez-la sous *Spécifique*, dans le champ *Pages*, par exemple `1-4`, `1,3-5` ou `1-3+6`. Si le champ est vide, tout le document est affiché.

### PowerPoint et LibreOffice

Cantara affiche lui-même les présentations aux formats `.pptx` et `.odp`. Ni PowerPoint ni LibreOffice n’ont besoin d’être installés. Les animations sont lues : *Suivant* exécute d’abord l’effet suivant et ne change de diapositive que lorsqu’il n’en reste plus.

Certaines choses ne sont pas reprises :

- Les vidéos et le son à l’intérieur d’une diapositive. Une image fixe apparaît à la place.
- Les effets déclenchés par un clic sur un objet précis, et les changements de couleur.
- Les diapositives qui avancent seules après un temps fixé.
- L’ancien format `.ppt`. Enregistrez d’abord ces fichiers au format `.pptx`.

> [!TIP]
> Avant le culte, parcourez en entier dans Cantara toute présentation qu’on vous a remise. Le design fourni « Noir sans bordure » l’affiche jusqu’au bord de l’écran.

## Images et vidéos

Pour les vidéos, choisissez sous *Spécifique* si elles démarrent seules et si elles se répètent. La console de présentation possède des boutons pour lire, mettre en pause, avancer, reculer et régler le volume.

MP4 et WebM sont les formats sûrs. Les fichiers portant les extensions `.mkv`, `.avi` ou `.wmv` ne sont pas proposés.

## Textes courts avec Markdown {#markdown}

Pour une annonce ou un verset, vous n’avez besoin d’aucun fichier. Ouvrez à gauche les textes Markdown, écrivez dans le champ *Ajouter du texte Markdown* et cliquez sur *Ajouter à la sélection*. Une ligne de trois traits d’union commence une nouvelle diapositive :

```markdown
# Bienvenue

Le culte commence à **10 h**.

---

## Après le culte

- Café dans le hall
- Répétition de la chorale à 12 h
```

Les prières, le credo et d’autres textes liturgiques ont aussi leur place ici. Pour les textes bibliques, il existe des [éléments à part](handbook/bible), qui connaissent les numéros de versets et la traduction.
