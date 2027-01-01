---
title: "Autres appareils du réseau"
linkTitle: "Autres appareils"
description: "Afficher et piloter des présentations sur le réseau local, utiliser la vue d’équipe et des écrans de scène."
weight: 100
part: 4
---

L’application installée peut diffuser une présentation vers les téléphones, les tablettes et les ordinateurs du même réseau, sans fil ou par câble. Ces appareils n’ont besoin que d’un navigateur.

## Activer la diffusion {#watching}

Dans la fenêtre de sélection, ouvrez sous *Général* la section *Afficher et commander sur d'autres appareils*. L’image provient de la vidéo de démonstration et montre l’interface anglaise.

{{< shot name="share" class="narrow" alt="Section de partage avec des interrupteurs pour le réseau local et le serveur" >}}
1. *Pour regarder* partage les diapositives.
2. Les autres appareils ouvrent cette adresse dans leur navigateur. Un clic la copie.
3. *Pour commander (console)* partage la console de présentation.
4. *Serveur Cantara* partage la présentation par Internet, voir [Utiliser un serveur Cantara](handbook/server-use#share).
{{< /shot >}}

Chaque usage a sa propre adresse. Dans l’exemple, `192.168.1.20` est l’ordinateur sur lequel fonctionne Cantara :

| Usage | Adresse |
|---|---|
| Regarder | `http://192.168.1.20:8420` |
| Piloter | `http://192.168.1.20:8420/console` |
| Jouer et chanter | `http://192.168.1.20:8420/teamview` |

Vous pouvez activer les interrupteurs avant la présentation. Les appareils attendent alors qu’elle commence.

## Mots de passe

Des mots de passe distincts existent pour regarder, pour piloter et pour la vue d’équipe. Vous les définissez en activant chaque option ou sous *Paramètres → Réseau*. Au besoin, vous pouvez aussi y changer le port.

> [!WARNING]
> Sans mot de passe, toute personne du même réseau peut ouvrir la page partagée, y compris la console. Protégez toujours le pilotage par un mot de passe si des invités utilisent aussi le Wi-Fi. La diffusion elle-même n’est pas chiffrée.

## Piloter depuis le téléphone

L’adresse avec `/console` ouvre la même console que sur l’ordinateur. La personne au piano peut par exemple faire défiler les diapositives depuis une tablette. Plusieurs personnes peuvent piloter en même temps.

## La vue d’équipe {#teamview}

La vue d’équipe s’adresse à celles et ceux qui jouent et chantent. Elle ne pilote pas la présentation.

{{< shot name="team" alt="Vue d’équipe avec trois commandes encadrées" >}}
1. Les flèches font défiler les éléments.
2. *Suivre la présentation* suit ce qui se passe dans la salle et met la strophe actuelle en rouge. Si vous changez d’élément à la main, il se désactive.
3. Chacun règle la taille pour soi. L’appareil la retient.
{{< /shot >}}

Entre les deux, vous choisissez ce que vous voulez voir : *Partition*, *Texte*, *Texte avec accords*, *Diapositives* ou *Vue d'ensemble*.

### Partition compacte ou écrite en entier {#notation-layout}

La partition a deux présentations :

{{< shot name="team-notes" alt="Vue d’équipe avec la partition écrite comme on la chante et la strophe actuelle encadrée en rouge" >}}
1. *Compact* montre chaque mélodie une seule fois, avec toutes les strophes en dessous, comme dans un recueil. Le chant prend peu de place et il n’y a presque pas à faire défiler.
2. *Comme chanté* écrit toutes les strophes et tous les refrains à la suite, avec chaque reprise. Sous les notes ne figure que le texte chanté à ce moment-là.
{{< /shot >}}

*Compact* convient si vous connaissez le chant et souhaitez une vue d’ensemble. *Comme chanté* est plus facile avec de nombreuses strophes ou un ordre inhabituel, car on lit simplement de haut en bas. Dans les deux cas, lorsque vous suivez la présentation, le passage chanté est mis en évidence. Sur les écrans étroits, les deux sont réunies dans une liste de choix, par exemple sous la forme *Partition · Compact*.

### Texte avec accords et colonnes {#chords}

{{< shot name="team-chords" alt="Vue d’équipe avec les accords au-dessus du texte sur deux colonnes" >}}
1. *Texte avec accords* place les accords au-dessus des syllabes. Cette vue est proposée pour les chants qui contiennent des accords et une mélodie.
2. Le curseur *Largeur des colonnes* rétrécit la partition et le texte. S’il y a assez de place, plusieurs colonnes se côtoient et vous faites moins défiler.
{{< /shot >}}

Le bouton à double flèche ouvre le curseur ; sur les écrans très larges, celui-ci est toujours visible. L’appareil retient la taille et la largeur séparément pour chaque vue.

Sur l’ordinateur doté de Cantara, ouvrez cette vue avec *Ouvrir la vue d'équipe*. Tant qu’aucune présentation n’est en cours, elle montre le déroulé actuel et sert donc aussi aux répétitions.

## Ouvrir une présentation d’un autre ordinateur {#remote}

Un ordinateur où Cantara est installé peut lui aussi suivre ou piloter. Il dessine lui-même les diapositives et ne transmet donc que peu de données.

1. Saisissez l’adresse de la présentation dans le champ de recherche, par exemple `192.168.1.20:8420` ou le lien d’un [serveur Cantara](handbook/server-use#share).
2. Cantara indique ce qui est partagé à cette adresse : la présentation, la console de présentation et la vue d’équipe.
3. Cliquez sur ce que vous voulez. Cela s’ouvre dans une fenêtre à part, même à côté de votre propre présentation.

Si un mot de passe est nécessaire, Cantara le demande. Si la connexion est coupée, la dernière diapositive reste affichée et Cantara se reconnecte tout seul. Sur le téléphone et dans la version pour navigateur, c’est la page web de la présentation qui s’ouvre. Sur le réseau local, les deux ordinateurs ont besoin d’une version récente.

## Vues : le bon contenu pour chaque écran {#views}

Une **vue** associe un lieu à une apparence. *Modifier les vues…* ouvre cette liste :

{{< shot name="views" alt="Boîte de dialogue des vues avec la projection et la diffusion" >}}{{< /shot >}}

Deux vues sont préparées : *Projection* pour le projecteur et *Diffusion* pour le réseau. La vue principale fixe la numérotation des diapositives et ne peut pas être retirée. Pour chacune, vous choisissez l’écran ou l’adresse réseau, le design et les paramètres des diapositives de chant.

### Exemple : un écran de scène

1. Créez un [design en vue moniteur](handbook/designs#monitor), par exemple une vue de l’orateur avec l’heure.
2. Cliquez sur *Ajouter une vue* et nommez-la « Scène ».
3. Si l’écran est relié à l’ordinateur, choisissez *Un écran*. S’il a son propre navigateur, choisissez *Le réseau* et saisissez une adresse comme `/stage`.
4. Attribuez-lui le nouveau design.

L’adresse est alors par exemple `http://192.168.1.20:8420/stage`.

### Exemple : des strophes entières sur le téléphone

Le projecteur montre deux lignes, mais un téléphone en affiche davantage. Donnez à la diffusion ses propres paramètres avec quatre lignes. Cantara arrondit à un multiple des lignes projetées, pour que les deux avancent ensemble.

## Intégrer les diapositives dans une retransmission en direct

Des programmes comme OBS peuvent utiliser une page web comme source. Indiquez-y l’adresse prévue pour regarder. Avec une vue à part, la retransmission reçoit un autre design que le projecteur.
