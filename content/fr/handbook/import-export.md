---
title: "Importer et exporter"
description: "Enregistrer des déroulés, exporter vers PowerPoint et PDF, imprimer des chants et ajouter des fichiers."
weight: 90
part: 3
---

Les deux boutons se trouvent en bas de la fenêtre de sélection.

{{< shot name="import-export" alt="Barre inférieure avec les boutons d’importation et d’exportation" >}}
1. *Importer...* ouvre des déroulés, des designs et des fichiers isolés.
2. *Exporter...* enregistre le déroulé actuel dans le format dont vous avez besoin.
{{< /shot >}}

## Enregistrer et exporter un déroulé {#export}

{{< shot name="export" alt="Boîte de dialogue d’exportation avec les catégories encadrées" >}}
1. Choisissez à gauche le type d’exportation.
2. *Enregistrer dans un fichier...* écrit le fichier.
{{< /shot >}}

| Catégorie | Résultat | Convient pour |
|---|---|---|
| Sélection Cantara | `.cantara.zip` avec tous les fichiers, designs et paramètres | enregistrer, sauvegarder, partager |
| Texte balisé | paroles en texte brut, Markdown, format Telegram ou selon votre modèle | feuilles de culte et messages |
| Partition | partitions en fichiers LilyPond ou ABC, un par chant | logiciels de notation musicale |
| PowerPoint | `.pptx` avec le design choisi | présenter sans Cantara |
| PDF | une page par diapositive, seulement dans l’application installée | imprimer et envoyer |

**Sélection Cantara** est le bon format si vous préparez le samedi et présentez le dimanche. Le fichier contient tout le nécessaire et s’ouvre sur n’importe quel ordinateur doté de Cantara 3. Pour Cantara 2, la même boîte de dialogue propose les formats `.songtex` et `.json`, qui ne peuvent contenir que des chants.

Lors d’une exportation vers **PowerPoint**, les diapositives issues de fichiers `.pptx` existants gardent leurs animations. Si elles ont un autre format de page ou proviennent d’un fichier `.odp`, elles sont insérées comme images.

Les accords au-dessus du texte n’apparaissent ni dans l’export PowerPoint ni dans le PDF des diapositives, qui ne contiennent que le texte. Les passages bibliques sont enregistrés avec leur texte. Ils peuvent donc aussi s’afficher sur un ordinateur qui n’a pas la traduction.

### Vos propres modèles de texte

Avec *Modèle personnalisé (Handlebars)*, vous décidez vous-même de la forme du texte :

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## Imprimer un chant {#songsheet}

Ouvrez le chant dans la [vue détaillée](handbook/songs) et cliquez sur *Exporter*.

{{< shot name="detail-export" alt="Boîte de dialogue pour exporter un seul chant" >}}{{< /shot >}}

*PDF avec partition* et *PDF sans partition* créent des pages prêtes à imprimer. Le format de page, l’orientation et la taille des notes sont au choix. La tonalité est celle dans laquelle vous voyez le chant. Si LilyPond est installé sur votre ordinateur, Cantara propose aussi *PDF par LilyPond*. *Fichier source* fournit le fichier tel quel.

## Importer {#import}

*Importer...* et le glissement d’un fichier dans la fenêtre donnent le même résultat. Cantara reconnaît de lui-même ce qu’il contient.

### Ouvrir un déroulé

Avant d’ouvrir le fichier, Cantara montre ce qu’il contient : combien d’éléments vous avez déjà, combien sont nouveaux et lesquels manquent. Vous décidez alors :

- **Ajouter les éléments manquants à mes dépôts** enregistre durablement les nouveaux chants et fichiers dans un dossier de votre choix. Avec *Uniquement pour cette session*, votre collection reste inchangée.
- **Ajouter aussi les designs de présentation et les paramètres des diapositives de chant** les ajoute à votre propre liste. Même sans cela, le déroulé garde l’apparence voulue par son auteur.

Les fichiers existants ne sont pas remplacés.

### Ajouter des fichiers isolés

Pour les chants, les images et d’autres fichiers, Cantara demande s’il faut les ajouter à une collection. Si vous refusez, ils n’appartiennent qu’au déroulé actuel.

Dans la vue détaillée, *Nouvel élément* convient également. Sous *Fichiers existants*, vous pouvez choisir plusieurs fichiers à la fois. Cantara les copie, et les originaux restent à leur place.

### Depuis d’autres programmes

- **CCLI SongSelect :** Téléchargez le fichier texte, remplacez son extension par `.ccli` et placez-le dans votre dossier de chants.
- **SongBeamer :** Cantara lit directement les fichiers `.sng`. Copiez-les dans votre dossier de chants.
- **Paroles trouvées sur Internet :** Collez-les comme l’explique [Créer un nouveau chant](handbook/songs#new).
