---
title: "À propos du projet"
linkTitle: "À propos"
description: "Comment Cantara est né et quel est le but du projet."
---

L’idée de Cantara est née en 2015 dans un groupe de jeunes protestants à Chemnitz, en Allemagne, du désir de pouvoir choisir rapidement des chants lors d’un camp chrétien et de les projeter pour chanter ensemble. Il était important de disposer d’un format de chants simple, permettant d’ajouter des paroles rapidement et même spontanément.
Fin 2015, Jan Martin Reckel a publié la version 1.0 et l’a mise à la disposition des Églises.

À partir de 2018, grâce à son utilisation au sein de la SMD Chemnitz (un groupe d’étudiants chrétiens en Allemagne), Cantara a connu un développement continu, principalement grâce à la collaboration de plusieurs étudiants en informatique.
Depuis 2020, Cantara est disponible sur GitHub et dans différents dépôts en ligne comme Snap, Winget et Flathub. C’est ainsi qu’a commencé sa diffusion dans le monde entier. On sait aujourd’hui que la version 2.0 est utilisée par des Églises en Chine, au Chili, aux États-Unis, en Ukraine, aux Pays-Bas et en Allemagne.

{{< shot name="cantara2-chile" class="narrow" alt="Intérieur d’une église pendant le culte : une strophe d’un cantique en espagnol est projetée sur le mur au-dessus de la chaire" >}}
Cantara 2 pendant un culte dans une église au Chili
{{< /shot >}}

Cantara 1 et 2 sont écrits en Lazarus et Free Pascal. Bien que ce soient d’excellents projets et langages de programmation, ils ont leurs limites : la prise en charge des smartphones et de WebAssembly est difficile à mettre en œuvre. De plus, il est apparu de plus en plus clairement qu’un affichage basé sur les technologies web offre de nombreux avantages, surtout si le logiciel devait être enrichi d’autres possibilités et formats d’affichage.

{{< shot name="cantara2" alt="Cantara 2 pendant une présentation : à gauche les chants choisis, au centre les diapositives, à droite l’aperçu avec « Amazing Grace »" >}}
Cantara 2 pendant une présentation
{{< /shot >}}

À partir de 2023, une réécriture complète a donc été planifiée pour la version 3. Rust et Dioxus avec Pico CSS se sont révélés être des candidats adaptés. Pour réunir les différents dépôts et projets, le CantaraProject a été créé, et la première étape a consisté à réécrire entièrement en Rust les fonctions existantes.
Grâce aux progrès rapides des grands modèles de langage, le développement de Cantara 3 s’est fortement accéléré à partir de la mi-2026, si bien que la première version bêta sera publiée en janvier 2027.

Cantara est développé dans le but de soutenir les cultes avec un logiciel stable et simple, qui couvre néanmoins toutes les fonctions nécessaires, et d’aider ainsi les Églises dans la louange. Que tout cela se fasse à la gloire de Dieu. Soli Deo Gloria !
