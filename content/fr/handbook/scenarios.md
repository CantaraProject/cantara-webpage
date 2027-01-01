---
title: "Exemples pratiques"
linkTitle: "Exemples pratiques"
description: "Groupe de maison, culte avec annonces en boucle, équipe musicale, Église bilingue et préparation en équipe."
weight: 55
part: 2
---

Ce chapitre montre à l’aide de situations typiques comment les fonctions de Cantara se complètent. Chaque exemple se suffit à lui-même. Adaptez ce qui est différent chez vous.

| Situation | Ce qu’il vous faut |
|---|---|
| [Chanter spontanément dans un groupe de maison](#homegroup) | un ordinateur portable et un téléviseur, ou les téléphones des participants |
| [Un culte complet](#service) | un ordinateur et un vidéoprojecteur |
| [Les musiciens jouent avec la vue d’équipe](#musicians) | en plus, un Wi-Fi et des tablettes |
| [Un culte en deux langues](#bilingual) | des chants en plusieurs langues |
| [Préparer en équipe, diffuser dans une seconde salle](#team) | un serveur Cantara |

## Chanter spontanément dans un groupe de maison {#homegroup}

*Huit personnes sont assises au salon. Personne n’a préparé de chants, chacun peut en demander un. L’un d’eux joue de la guitare.*

**Avant, une seule fois :** Ajoutez une [collection de chants](handbook/repositories). Elle est enregistrée sur l’ordinateur et reste disponible sans Internet. Choisissez un design sobre, pour un petit téléviseur par exemple *Gros caractères*.

**Le soir même :**

1. Branchez le téléviseur, ajoutez le premier chant et lancez la présentation.
2. Quand quelqu’un demande un chant, cliquez sur *Modifier la sélection* dans la console. Le chant actuel reste pendant ce temps sur le téléviseur.
3. Tapez quelques mots du titre ou du texte, ou le numéro du recueil. <kbd>Entrée</kbd> place le résultat dans le déroulé.
4. Cliquez sur *Mettre à jour la présentation* et revenez à la console. Un clic sur le nouveau chant l’affiche.

{{< shot name="plain-search" alt="Recherche d’un chant demandé" >}}{{< /shot >}}

**Pour la guitare**, activez *Texte avec accords* dans la console. Les accords figurent alors sur l’ordinateur ; sur le téléviseur, le texte seul. Si un chant est trop haut, modifiez sa *Tonalité* dans le déroulé, sous *Spécifique*. Les accords changent aussi.

**Sans téléviseur**, c’est possible également : activez *Pour regarder* et transmettez l’adresse. Tous ceux qui sont sur le même Wi-Fi lisent alors sur leur téléphone. C’est décrit dans [Autres appareils du réseau](handbook/network).

## Un culte complet {#service}

*Avant le début défilent des annonces et une publicité pour le camp d’été. Pendant le culte alternent chants, lecture, liturgie parlée et prédication. Ensuite, les annonces reprennent.*

{{< shot name="service" alt="Déroulé d’un culte, l’avance automatique des annonces est encadrée" >}}
1. Le déroulé contient tout dans le bon ordre, avec les annonces au début et à la fin.
2. Les annonces avancent toutes seules et recommencent sans cesse.
{{< /shot >}}

| Partie | Élément | Réglage |
|---|---|---|
| Avant le culte | fichier de présentation avec annonces et publicité | avance tout seul, se répète |
| Accueil, prières, credo | texte Markdown | |
| Chants | chants | strophes et tonalité selon les besoins |
| Lecture biblique | passage biblique | titre « Lecture », numéros de versets |
| Prédication | fichier de présentation : PDF, PowerPoint ou LibreOffice | design *Noir sans bordure* |
| Après le culte | les mêmes annonces encore une fois | avance tout seul, se répète |

### Les annonces en boucle {#loop}

1. Créez les annonces dans PowerPoint ou LibreOffice, une diapositive par annonce. Un PDF convient aussi.
2. Ajoutez le fichier comme premier élément du déroulé.
3. Dans la partie *Spécifique*, activez *Avancer automatiquement*. Saisissez par exemple 10 sous *Secondes par diapositive* et choisissez *Recommencer le chapitre actuel* sous *Après la dernière diapositive*.
4. Cliquez une seconde fois sur le fichier dans la bibliothèque. Il figure alors aussi à la fin du déroulé. Réglez-y la même chose, car chaque élément a ses propres réglages.

Lancez la présentation une demi-heure avant le début. La boucle tourne jusqu’à ce que vous cliquiez sur l’élément suivant, à gauche dans la console. Après la bénédiction, cliquez de même sur les annonces de la fin.

### Textes liturgiques en Markdown {#liturgy}

Pour les parties parlées, vous n’avez pas besoin de présentation. Écrivez-les [en texte Markdown](handbook/running-order#markdown). Trois tirets commencent une nouvelle diapositive, deux espaces en fin de ligne une nouvelle ligne :

```markdown
## Credo

Je crois en Dieu,  
le Père tout-puissant,  
créateur du ciel et de la terre.

---

Je crois en Jésus-Christ,  
son Fils unique, notre Seigneur…
```

Déposez les textes qui reviennent chaque semaine comme fichiers `.md` dans votre dossier de chants. Un clic suffit alors.

### Lecture et prédication {#sermon}

La lecture s’ajoute comme [passage biblique](handbook/bible). Faites glisser les diapositives de la prédication dans la fenêtre sous forme de fichier. Parcourez-les une fois avant, car [tous les effets](handbook/running-order#powerpoint) ne sont pas restitués. Pour que chants, lecture et prédication aient chacun leur apparence, définissez le [design selon le type de contenu](handbook/designs).

{{< shot name="service-console" alt="Console de présentation avec toutes les parties du culte" >}}
1. À gauche figurent toutes les parties du culte. C’est ainsi que vous passez de la boucle à la partie suivante.
{{< /shot >}}

Enregistrez le déroulé terminé au format [`.cantara.zip`](handbook/import-export#export). Pour le dimanche suivant, rouvrez-le et ne remplacez que les chants, la lecture et la prédication.

## Les musiciens jouent avec la vue d’équipe {#musicians}

*Le vidéoprojecteur affiche le texte du chant. Le pianiste a besoin de la partition, le guitariste des accords, les chanteurs veulent voir le texte ou la mélodie. Tous ont apporté une tablette ou un téléphone.*

1. Sur l’ordinateur, ouvrez *Afficher et commander sur d'autres appareils* et activez *Pour jouer et chanter avec (vue d'équipe)*. Définissez un mot de passe si des invités utilisent aussi le Wi-Fi.
2. Les musiciens ouvrent l’adresse affichée dans leur navigateur, par exemple `http://192.168.1.20:8420/teamview`, et l’enregistrent comme favori.
3. Chacun choisit sa vue et sa taille. L’appareil retient les deux.

| Rôle | Vue adaptée |
|---|---|
| Piano, orgue, instruments mélodiques | *Partition*, *Comme chanté* |
| Guitare, basse | *Texte avec accords*, colonnes étroites |
| Chant | *Texte* ou *Partition*, *Compact* |
| Technique, direction | *Vue d'ensemble* |

{{< shot name="plain-chords" alt="Vue d’équipe avec les accords au-dessus du texte" >}}{{< /shot >}}

**Pendant le culte**, *Suivre la présentation* reste activé. La vue passe alors d’elle-même au chant suivant et encadre en rouge la strophe actuelle. Qui veut déjà regarder le chant suivant n’a qu’à tourner la page. Cela arrête la synchronisation sur cet appareil et rien ne change sur le vidéoprojecteur. L’interrupteur ramène à l’endroit actuel.

**Les strophes et la tonalité** viennent du déroulé. Si vous y supprimez la strophe 3 ou baissez un chant d’un ton, tous les musiciens le voient.

**Pour la répétition**, lancez la présentation comme le dimanche. Sur l’ordinateur lui-même, *Ouvrir la vue d'équipe* affiche le déroulé même sans présentation en cours.

> [!TIP]
> Désactivez sur les tablettes le verrouillage automatique de l’écran et apportez des câbles de recharge. Celui qui doit aussi faire avancer les diapositives reçoit l’adresse de la console au lieu de celle de la vue d’équipe.

## Un culte en deux langues {#bilingual}

*Une partie de l’assemblée parle français, une autre anglais.*

- **Chants :** Créez des paramètres de diapositives qui affichent [les deux langues l’une sous l’autre](handbook/song-slides#bilingual).
- **Lecture :** Cochez deux traductions pour le [passage biblique](handbook/bible#choose). Cantara fait correspondre les versets, même là où ils sont numérotés différemment.
- **Une langue par appareil :** Les deux langues au vidéoprojecteur, mais une seule sur les téléphones ? Ajoutez une [vue](handbook/network#views) pour le réseau avec l’adresse `/english` et attribuez-lui des paramètres de diapositives avec cette seule langue.

## Préparer en équipe, diffuser dans une seconde salle {#team}

*L’équipe musicale choisit les chants, les diapositives de la prédication arrivent le samedi soir et, dans la salle voisine, les parents de jeunes enfants doivent pouvoir suivre.*

1. L’équipe musicale réunit les chants et enregistre le déroulé [sur le serveur](handbook/server-use), par exemple sous le nom « 3e dimanche de l’Avent ».
2. Le prédicateur l’ouvre chez lui, ajoute ses diapositives et la lecture et remplace la version enregistrée.
3. Le dimanche, le technicien ouvre le déroulé et partage la présentation par le serveur. Elle est alors déjà [reliée au déroulé](handbook/server-use#order).
4. Dans la salle voisine, quelqu’un ouvre le même déroulé et clique sur *Rejoindre*. Il n’y a pas de lien à envoyer.

Avec les autorisations, vous décidez que tous les membres peuvent regarder, que l’équipe musicale ouvre la vue d’équipe et que seuls les techniciens pilotent.
