---
title: Running a Cantara server
linkTitle: Running a server
description: Installation with Docker, HTTPS, members and permissions, login, email and backups.
weight: 12
part: 4
---

This chapter is for people who administer a server. You should be familiar with the command line and Docker.

## Requirements

- a server with Docker and Docker Compose
- a domain of your own with a certificate, for running over HTTPS
- enough storage for the files, videos above all

The server stores users, versions and running orders in PostgreSQL. Songs and other files are kept in a directory or in S3-compatible storage.

## Installation with Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

Open `deploy/.env` and enter at least these values:

| Variable | Meaning |
|---|---|
| `POSTGRES_PASSWORD` | password of the database |
| `CANTARA_PUBLIC_URL` | address at which the server can be reached, without a trailing slash |
| `CANTARA_TENANT_NAME` | name of your church |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | email address of the first administrator |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | their password for the first login |

Then start the server:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

The first time, the image is built on your machine, which can take a while. After that, the server answers at `http://localhost:8080`. Log in as administrator and change the password.

> [!WARNING]
> The example file contains placeholders such as `change-me`. Replace all of them before the server can be reached from the internet.

## HTTPS with a reverse proxy

Put a reverse proxy with TLS in front of the server. An example for nginx:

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

The lines with `Upgrade` are needed for shared presentations. Also set the following in `deploy/.env`:

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
CANTARA_BEHIND_PROXY=true
```

`CANTARA_BEHIND_PROXY` may only be switched on if there really is a proxy in front. The server then also counts login attempts by network address. Make sure that port 8080 cannot additionally be reached from outside.

## Members, groups and libraries {#admin}

Open the administration in the browser at `/admin`, or in the program with *Administer* in the server settings.

1. **Create a library:** *New library*, then add files. A ZIP archive is imported as a whole collection.
2. **Form groups,** such as “Tech” and “Music team”. A group can have a leader who invites further people.
3. **Invite people:** If sending email is not set up, you get a link to pass on. It is shown only once.
4. **Share a library** with individual people or groups:

| Permission | Allows |
|---|---|
| may read | using songs |
| may change | also editing and uploading |
| may also share | also giving permissions to others |

Administrators may always do everything within their organization. Permissions apply to whole libraries. If only a few people are to see a song, it belongs in a library of its own.

## Invitations by email

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` uses port 587, `tls` port 465. If a message cannot be sent, the invitation remains valid, and you pass on the link yourself.

## Login with existing accounts (OpenID Connect)

If your church already runs a central login such as Keycloak or Authentik, connect it in the administration under *Logging in through your own directory*. You need the issuer, the client ID and, where applicable, the client secret. Enter the redirect address shown there with your provider.

If you wish, everyone who logs in this way becomes a member, even without an invitation. `CANTARA_PASSWORD_LOGIN=false` switches off password login altogether. Check first that logging in through the provider works.

## Further settings

| Variable | Default | Meaning |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | allow accounts without an invitation |
| `CANTARA_ALLOW_SHARING` | `true` | share presentations through links |
| `CANTARA_SINGLE_TENANT` | `true` | one organization per server, `false` for several |
| `CANTARA_DATA` | Docker volume | directory for the files, for example `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 GiB | largest file allowed |
| `CANTARA_MAX_ORGANISATION_BYTES` | unlimited | storage per organization |
| `CANTARA_SESSION_DAYS` | 30 | days until an unused browser is logged out |
| `CANTARA_PROGRAM_DAYS` | 180 | the same for the installed program |

Variables for S3 storage begin with `CANTARA_S3_`. All of them are explained in [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example).

## Backups {#backup}

A complete backup consists of the database and the files. The two belong together.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

In addition, back up the directory from `CANTARA_DATA`, the Docker volume or the S3 storage. Keep the backup on another device, and practice restoring it before you need to.

## Updating

Make a backup first. Then:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

The server makes changes to the database itself when it starts. Update the installed programs at about the same time, so that both know the same kinds of files.

## For developers

Every server describes its interface at `/api/v1/docs`; the OpenAPI document is at `/api/v1/openapi.json`. `/healthz` and `/readyz` are there for monitoring. The server is licensed under the AGPL, version 3 or later. Anyone who offers a modified version over a network must make its source code available.
