---
title: "Afficher et lire des passages bibliques"
linkTitle: "Passages bibliques"
description: "Ajouter des traductions, placer des passages bibliques dans le déroulé, comparer des traductions et lire la Bible."
weight: 45
part: 2
---

Un passage biblique est un élément à part entière du déroulé. Cantara répartit lui-même le texte en diapositives et peut l’afficher en plusieurs traductions à la fois.

## Ajouter une traduction {#add}

Cantara est livré sans Bible. Vous installez au moins une traduction, une seule fois, sous *Paramètres → Bible*.

{{< shot name="bible-settings" alt="Paramètres, section Bible, avec les traductions installées et le catalogue" >}}
1. *Ajouter depuis un fichier (USFM, OSIS ou JSON)* lit un fichier que vous avez déjà.
2. Cette liste contient plus de 30 traductions d’eBible.org qui peuvent être diffusées, dont la Louis Segond 1910 et la Bible Ostervald.
3. *Télécharger* récupère la traduction sélectionnée.
{{< /shot >}}

Dans l’application installée, la traduction est aussitôt disponible. Dans le navigateur, seul le fichier est téléchargé. Ajoutez-le ensuite avec le premier bouton.

Si vous avez votre propre dossier ou une bibliothèque sur un [serveur Cantara](handbook/server-use), vous pouvez aussi y déposer la traduction avec *Ajouter les nouvelles traductions à*. Cantara trouve sans autre démarche les traductions qui sont dans vos [dépôts](handbook/repositories#filetypes).

> [!WARNING]
> Les traductions récentes sont le plus souvent protégées par le droit d’auteur. Vérifiez auprès de l’éditeur si vous pouvez enregistrer le texte et l’afficher pendant le culte.

## Placer un passage biblique dans le déroulé {#choose}

{{< shot name="bible" alt="Fenêtre de sélection avec la Bible ouverte" >}}
1. Le symbole du livre, à gauche, ouvre la Bible.
2. Saisissez le passage, par exemple `Jean 15.1-8`, et appuyez sur <kbd>Entrée</kbd>. Ou choisissez le livre, le chapitre et les versets dans les listes en dessous.
3. Cochez les traductions. S’il y en a plusieurs, un chiffre indique l’ordre.
4. Plus bas, vous réglez la disposition et les indications. *Ajouter le passage* place alors le passage dans le déroulé.
{{< /shot >}}

Ces indications sont possibles :

- **Disposition :** *Côte à côte* convient pour comparer, *L'une sous l'autre* laisse plus de place aux longues lignes.
- **Source :** *Afficher la référence* et *Afficher le nom de la traduction* s’activent séparément, de même que les numéros de versets.
- *Versets par diapositive au maximum* : si vous laissez le champ vide, Cantara adapte la quantité à la place disponible.
- **Titre :** figure sur sa propre diapositive avant le texte, par exemple « Lecture ».
- **En-tête :** figure au-dessus du texte sur chaque diapositive.

Tout, sauf le passage lui-même, peut encore être modifié plus tard dans la partie *Spécifique*. Pour un autre passage, retirez l’élément et ajoutez-en un nouveau.

## Comment le texte est réparti {#slides}

{{< shot name="plain-bible" alt="Diapositive avec un passage biblique en deux traductions côte à côte" >}}{{< /shot >}}

Cantara calcule ce qui tient sur une diapositive à partir de la taille de la police et des marges du [design](handbook/designs). Il coupe de préférence à la fin d’un paragraphe ou d’une phrase, et toutes les traductions changent au même verset. Si vous voulez moins de texte par diapositive, choisissez une police plus grande ou limitez le nombre de versets.

Toutes les Bibles ne comptent pas les versets de la même façon. Beaucoup d’éditions allemandes comptent aussi le titre d’un psaume, les anglaises non. Cantara place pourtant le même texte côte à côte et indique pour chaque traduction sa propre numérotation, par exemple *Psalm 51,3* à côté de *Psalm 51:1*.

## Lire la Bible et comparer des traductions {#read}

{{< shot name="bible-read" alt="Vue détaillée avec un chapitre de la Bible en deux traductions" >}}
1. Dans la vue détaillée, choisissez une traduction, puis le livre et le chapitre. À la fin du texte, vous passez au chapitre suivant.
2. *Comparer* place d’autres traductions à côté.
{{< /shot >}}

La taille de la police est réglable. La lecture ne change rien à la présentation en cours.

## Bon à savoir

- Le déroulé enregistré contient le texte du passage. Il apparaît aussi sur un ordinateur qui n’a pas cette traduction.
- La recherche de la fenêtre de sélection ne porte pas sur la Bible.
- Cantara n’affiche ni les notes, ni les renvois, ni les livres deutérocanoniques.
