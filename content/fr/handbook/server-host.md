---
title: "Gérer un serveur Cantara"
linkTitle: "Gérer un serveur"
description: "Installation avec Docker, HTTPS, membres et droits, connexion, courrier et sauvegardes."
weight: 12
part: 4
---

Ce chapitre s’adresse aux personnes qui administrent un serveur. Il est bon de connaître la ligne de commande et Docker.

## Prérequis

- un serveur avec Docker et Docker Compose
- un nom de domaine à vous avec certificat, pour un fonctionnement en HTTPS
- assez d’espace pour les fichiers, surtout pour les vidéos

Le serveur conserve les utilisateurs, les versions et les déroulés dans PostgreSQL. Les chants et les autres fichiers se trouvent dans un répertoire ou dans un stockage compatible S3.

## Installation avec Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

Ouvrez `deploy/.env` et renseignez au moins ces valeurs :

| Variable | Signification |
|---|---|
| `POSTGRES_PASSWORD` | mot de passe de la base de données |
| `CANTARA_PUBLIC_URL` | adresse à laquelle on accède au serveur, sans barre oblique à la fin |
| `CANTARA_TENANT_NAME` | nom de votre Église |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | adresse électronique du premier administrateur |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | son mot de passe pour la première connexion |

Lancez ensuite le serveur :

```bash
docker compose -f deploy/docker-compose.yml up -d
```

La première fois, l’image est construite sur votre machine, ce qui peut prendre un moment. Le serveur répond ensuite à l’adresse `http://localhost:8080`. Connectez-vous comme administrateur et changez le mot de passe.

> [!WARNING]
> Le fichier d’exemple contient des valeurs provisoires comme `change-me`. Remplacez-les toutes avant que le serveur soit accessible depuis Internet.

## HTTPS avec un proxy inverse

Placez devant le serveur un proxy inverse avec TLS. Un exemple pour nginx :

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name songs.example.org;

    ssl_certificate     /etc/letsencrypt/live/songs.example.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/songs.example.org/privkey.pem;

    client_max_body_size 2g;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 1h;
    }
}
```

Les lignes contenant `Upgrade` sont nécessaires aux présentations partagées. Ajoutez en outre dans `deploy/.env` :

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
CANTARA_BEHIND_PROXY=true
```

`CANTARA_BEHIND_PROXY` ne doit être activé que s’il y a réellement un proxy devant. Le serveur compte alors aussi les tentatives de connexion par adresse réseau. Veillez à ce que le port 8080 ne soit pas accessible en plus de l’extérieur.

## Membres, groupes et bibliothèques {#admin}

L’administration s’ouvre dans le navigateur sous `/admin`, ou dans l’application avec *Administrer* dans les paramètres du serveur.

1. **Créer une bibliothèque :** *Nouvelle bibliothèque*, puis ajouter des fichiers. Une archive ZIP est importée comme recueil complet.
2. **Former des groupes,** par exemple « Technique » et « Musique ». Un groupe peut avoir un responsable qui invite d’autres personnes.
3. **Inviter des personnes :** Si le courrier n’est pas configuré, vous recevez un lien à transmettre. Il n’est affiché qu’une seule fois.
4. **Partager une bibliothèque** avec des personnes ou des groupes :

| Droit | Permet de |
|---|---|
| peut lire | utiliser les chants |
| peut modifier | en plus, modifier et envoyer des fichiers |
| peut aussi partager | en plus, donner des droits à d’autres |

Les administrateurs peuvent toujours tout faire dans leur organisation. Les droits valent pour des bibliothèques entières. Si seules quelques personnes doivent voir un chant, placez-le dans une bibliothèque à part.

## Invitations par courrier électronique

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` utilise le port 587 et `tls` le port 465. Si un message ne peut pas être envoyé, l’invitation reste valable et vous transmettez le lien vous-même.

## Connexion avec des comptes existants (OpenID Connect)

Si votre Église dispose déjà d’une connexion centrale comme Keycloak ou Authentik, reliez-la dans l’administration sous *Connexion via votre propre annuaire*. Il vous faut l’émetteur (issuer), l’identifiant client et, le cas échéant, le secret du client. Enregistrez auprès du fournisseur l’adresse de redirection affichée.

Si vous le souhaitez, toute personne qui se connecte par cette voie devient membre même sans invitation. Avec `CANTARA_PASSWORD_LOGIN=false`, vous désactivez complètement la connexion par mot de passe. Vérifiez auparavant que l’accès par le fournisseur fonctionne.

## Autres réglages

| Variable | Valeur initiale | Signification |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | autoriser les comptes même sans invitation |
| `CANTARA_ALLOW_SHARING` | `true` | partager des présentations par lien |
| `CANTARA_SINGLE_TENANT` | `true` | une organisation par serveur, `false` pour plusieurs |
| `CANTARA_DATA` | volume Docker | répertoire des fichiers, par exemple `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 Gio | taille maximale d’un fichier |
| `CANTARA_MAX_ORGANISATION_BYTES` | sans limite | espace par organisation |
| `CANTARA_SESSION_DAYS` | 30 | jours avant la déconnexion d’un navigateur inactif |
| `CANTARA_PROGRAM_DAYS` | 180 | de même pour l’application installée |

Les variables du stockage S3 commencent par `CANTARA_S3_`. Toutes sont expliquées dans [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example).

## Sauvegardes {#backup}

Une sauvegarde complète comprend la base de données et les fichiers. Les deux vont ensemble.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

Copiez aussi le répertoire de `CANTARA_DATA`, le volume Docker ou le stockage S3. Conservez la sauvegarde sur un autre appareil et essayez la restauration avant d’en avoir besoin.

## Mettre à jour

Faites d’abord une sauvegarde. Ensuite :

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

Au démarrage, le serveur effectue lui-même les modifications de la base de données. Mettez les applications installées à jour à peu près au même moment, pour que les deux côtés connaissent les mêmes types de fichiers.

## Pour les développeurs

Chaque serveur décrit son interface sous `/api/v1/docs` ; le document OpenAPI se trouve sous `/api/v1/openapi.json`. `/healthz` et `/readyz` servent à la surveillance. Le serveur est publié sous licence AGPL, version 3 ou ultérieure. Quiconque propose par le réseau une version modifiée doit en mettre le code source à disposition.
