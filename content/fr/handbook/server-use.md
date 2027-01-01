---
title: "Utiliser un serveur Cantara"
linkTitle: "Utiliser un serveur"
description: "Partager des bibliothèques, des déroulés et des designs, et diffuser des présentations par Internet."
weight: 110
part: 4
---

Un serveur Cantara est le lieu commun des chants, des designs et des déroulés d’une Église. Ce chapitre s’adresse aux personnes qui utilisent un serveur existant. Le [chapitre suivant](handbook/server-host) décrit comment l’installer.

Avez-vous besoin d’un serveur ? Pour une personne et un ordinateur, un dossier suffit. Un serveur est utile lorsque plusieurs personnes entretiennent le même répertoire, lorsque les déroulés se préparent à plusieurs ou lorsque quelqu’un doit suivre la présentation hors du bâtiment.

## Se connecter dans le navigateur

Ouvrez l’adresse du serveur. Si vous avez reçu une invitation, créez votre compte à l’aide du lien envoyé. Une fois connecté, vous utilisez Cantara dans le navigateur avec les bibliothèques partagées avec vous.

Si vous avez oublié votre mot de passe, demandez sur la page de connexion un lien pour en choisir un nouveau. Si le serveur n’envoie pas d’e-mails, la personne qui le gère crée ce lien pour vous.

## Relier l’application installée {#login}

1. Ouvrez *Paramètres → Réseau*, puis *Serveur Cantara*.
2. Cliquez sur *Se connecter* et saisissez l’adresse, par exemple `songs.example.org`.
3. Votre navigateur ouvre la page de connexion. Connectez-vous, puis revenez à Cantara.
4. Choisissez les bibliothèques que vous voulez utiliser.

Sur un appareil sans navigateur adapté, choisissez *Se connecter avec un code*. Cantara affiche alors un code à saisir sur un autre appareil.

Une bibliothèque du serveur se comporte comme tout autre [dépôt](handbook/repositories). Elle est enregistrée sur votre appareil et reste disponible en cas de coupure d’Internet. Pour les grandes bibliothèques, vous pouvez désactiver *Garder les images, PDF et vidéos disponibles hors ligne* afin d’économiser de la place.

> [!TIP]
> Si vous avez désactivé cette option, préparez le déroulé tant que vous avez Internet. Cantara télécharge les fichiers dès qu’ils sont ajoutés au déroulé.

## Modifier des chants à plusieurs

Si vous avez le droit d’écrire dans une bibliothèque, vous modifiez ses chants comme [les vôtres](handbook/songs). Chaque enregistrement crée une nouvelle version sur le serveur. Sans connexion, Cantara conserve la modification et l’envoie plus tard.

- **Versions** montre les états antérieurs. *Restaurer* en fait de nouveau la version actuelle pour tout le monde.
- Des **conflits** surviennent quand une autre personne a modifié le même chant entre-temps. Vous pouvez garder votre version, prendre celle du serveur ou comparer les deux ligne par ligne.
- **Envoyer** place un chant de votre dossier dans une bibliothèque du serveur.

## Préparer des déroulés à plusieurs

Dès que vous êtes connecté, le bouton *Serveur* apparaît dans la fenêtre de sélection. Vous y enregistrez le déroulé actuel sous un nom comme « Troisième dimanche de l’Avent » et ouvrez ceux des autres. La recherche dans la liste se fait par nom, par date et par personne. *Remplacer par celui-ci* remplace un déroulé enregistré par l’actuel.

Si Cantara signale à l’ouverture que des éléments manquent, la bibliothèque d’où ils viennent n’est sans doute pas reliée à votre appareil.

## Les designs de l’Église

Sous *Designs et paramètres des diapositives de chant*, dans les paramètres du serveur, *Reprendre* récupère ce que votre Église a préparé. Vous pouvez aussi y proposer les vôtres. L’image de fond et les polices sont transmises avec.

## Partager une présentation par le serveur {#share}

Contrairement au [réseau local](handbook/network), les spectateurs peuvent ici se trouver n’importe où.

1. Dans la fenêtre de sélection, ouvrez *Afficher et commander sur d'autres appareils*.
2. Sous *Serveur Cantara*, activez l’interrupteur *Pour regarder et commander*.
3. Transmettez le lien. Il y en a un pour regarder et un pour piloter.

Avec le lien pour regarder, on suit la présentation sans compte et on peut aussi ouvrir la vue d’équipe. Pour piloter, il faut se connecter, sauf si vous activez *Commander sans connexion*. À la fin de la présentation, le lien n’est plus valable.

### Relier la présentation à son déroulé {#order}

Si le déroulé est enregistré sur le serveur, la présentation partagée peut lui être associée. Les membres de votre Église n’ont alors plus besoin de lien.

{{< shot name="server-share" alt="Partage par le serveur avec déroulé et autorisations" >}}
1. *Fait partie du déroulé* indique le déroulé. Si vous l’avez ouvert depuis le serveur ou enregistré dessus, il est déjà sélectionné.
2. Sous *Autorisations des membres*, vous décidez qui peut faire quoi. Les valeurs de départ viennent de votre Église.
{{< /shot >}}

| Autorisation | Permet |
|---|---|
| *Aucun accès* | rien, mais le déroulé montre qu’il est en cours de présentation |
| *Regarder* | de suivre la présentation |
| *Regarder et vue d'équipe* | en plus, la partition, les textes et les diapositives dans la vue d’équipe |
| *Commander* | en plus, la console de présentation |

L’autorisation vaut pour tous les membres, pour un groupe ou pour des personnes précises. Si plusieurs s’appliquent, la plus étendue compte. Celui qui partage la présentation peut toujours la piloter, tout comme les administrateurs.

### Rejoindre une présentation en cours {#join}

{{< shot name="server-join" alt="Liste des déroulés sur le serveur, l’un d’eux est en cours de présentation" >}}
1. Derrière *Serveur*, vous voyez pour chaque déroulé s’il est en cours de présentation, et par qui.
2. Avec *Rejoindre*, *Commander* ou *Vue d'équipe*, vous ouvrez ce qui est partagé avec vous.
{{< /shot >}}

Les mêmes boutons se trouvent au-dessus du déroulé dès que vous l’avez ouvert. Si la présentation ne commence que plus tard, ils apparaissent d’eux-mêmes peu après.

## Se déconnecter

*Se déconnecter* retire de vos dépôts les bibliothèques de ce serveur et supprime de l’appareil les fichiers enregistrés. Tout est conservé sur le serveur. Attendez que les modifications en suspens aient été transmises.
