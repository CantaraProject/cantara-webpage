---
title: "Diapositives de chant : comment le texte se répartit"
linkTitle: "Diapositives de chant"
description: "Lignes par diapositive, plusieurs langues, partition, diapositive de titre et informations du chant."
weight: 80
part: 3
---

Les **paramètres des diapositives de chant** déterminent comment un chant devient des diapositives. Ils se trouvent sous *Paramètres → Paramètres des diapositives de chant*. Avec *Dupliquer*, vous pouvez en créer plusieurs, par exemple « Quatre lignes » et « Français et anglais », et choisir ceux qui conviennent dans la fenêtre de sélection.

## Les principaux interrupteurs

{{< shot name="slide-settings" alt="Paramètres des diapositives de chant avec trois interrupteurs encadrés" >}}
1. *Afficher la diapositive de titre* commence chaque chant par une diapositive qui ne contient que le titre.
2. *Afficher l'aperçu des lignes suivantes* affiche en petit les premières lignes de la diapositive suivante, pour que l’assemblée sache comment cela continue.
3. *Diapositive vide à la fin* laisse le fond affiché jusqu’au début de l’élément suivant.
{{< /shot >}}

**Nombre maximal de lignes par diapositive** partage les longues strophes. Si le champ est vide, chaque strophe tient en entier sur une diapositive. Dans les grandes salles, quatre lignes donnent un bon résultat.

## Langues et partition

Sous *Disposition*, vous avez le choix entre trois possibilités :

- **Une langue :** Sans autre indication, Cantara utilise la langue par défaut du chant. Un code comme `en` ou `zh` en fixe une autre (`fr` pour le français).
- **Plusieurs langues :** Les textes se placent les uns sous les autres, tous ceux qui existent ou seulement ceux que vous indiquez.
- **Partition et langues :** Vous composez ligne par ligne ce qui apparaît. La partition comprend les paroles de la première langue, les autres suivent en dessous.

Si la langue souhaitée manque dans un chant, Cantara affiche la langue par défaut. L’interrupteur du jianpu remplace la portée par des chiffres sur les diapositives.

Avec l’interrupteur *Texte avec accords*, les diapositives affichent les accords au-dessus des syllabes. En général, ce n’est pas destiné au vidéoprojecteur mais à un écran pour les musiciens : créez pour cela des paramètres de diapositives à part et attribuez-les à la [vue](handbook/network#views) voulue.

### Exemple : français et anglais ensemble {#bilingual}

1. Sélectionnez des paramètres, cliquez sur *Dupliquer* et nommez la copie « Français et anglais ».
2. Sous *Disposition*, choisissez *Plusieurs langues* et indiquez `fr` puis `en`, dans cet ordre.
3. Réglez *Nombre maximal de lignes par diapositive* sur 2. Chaque diapositive contient alors deux lignes dans chaque langue.
4. Dans la fenêtre de sélection, choisissez ces paramètres sous *Général*.

Le chant doit contenir les paroles dans les deux langues. [Modifier des chants](handbook/songs) et [Les formats de chant](handbook/song-format) expliquent comment ajouter la seconde.

## Informations sur le chant : auteur, droits et autres {#meta}

Le *Modèle des métadonnées* détermine quelles informations du chant apparaissent. Le nom d’une [étiquette](handbook/songs#tags) se place entre doubles accolades :

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

Pour un chant dont l’auteur est connu, cela donne « Amazing Grace (John Newton) », sinon simplement « Amazing Grace ». `{{#if …}}` évite les parenthèses vides. Un modèle peut comporter plusieurs lignes :

```handlebars
{{#if author}}Paroles : {{author}}{{/if}}
{{#if composer}}Musique : {{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}Chant CCLI n° {{ccli_song_number}}{{/if}}
```

L’aperçu voisin montre le résultat sur un exemple. En dessous, vous choisissez si les informations figurent sur toutes les diapositives, sur celle du titre, sur la première ou sur la dernière.

> [!TIP]
> Pour les chants sous licence CCLI, il faut en général indiquer le titre, les auteurs, les droits et votre numéro de licence. Comme ce numéro ne change pas, écrivez-le directement comme texte dans le modèle.

## Partager les paramètres

*Exporter...* enregistre un fichier portant l’extension `.cantara-slides.json`. Il s’ouvre lui aussi avec *Importer...* dans la fenêtre de sélection.
