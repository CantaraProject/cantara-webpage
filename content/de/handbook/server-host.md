---
title: Einen Cantara-Server betreiben
linkTitle: Einen Server betreiben
description: Installation mit Docker, HTTPS, Mitglieder und Rechte, Anmeldung, E-Mail und Datensicherung.
weight: 120
part: 4
---

Dieses Kapitel richtet sich an Personen, die einen Server verwalten. Sie sollten mit der Kommandozeile und mit Docker vertraut sein.

## Voraussetzungen

- ein Server mit Docker und Docker Compose
- eine eigene Domain mit Zertifikat für den Betrieb über HTTPS
- genug Speicherplatz für die Dateien, vor allem für Videos

Der Server speichert Benutzer, Versionen und Abläufe in PostgreSQL. Lieder und andere Dateien liegen in einem Verzeichnis oder in einem S3-kompatiblen Speicher.

## Installation mit Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

Öffnen Sie `deploy/.env` und tragen Sie mindestens diese Werte ein:

| Variable | Bedeutung |
|---|---|
| `POSTGRES_PASSWORD` | Passwort der Datenbank, nur aus Buchstaben und Ziffern |
| `CANTARA_PUBLIC_URL` | Adresse, unter der der Server erreichbar ist, ohne Schrägstrich am Ende |
| `CANTARA_TENANT_NAME` | Name Ihrer Gemeinde |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | E-Mail-Adresse des ersten Administrators |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | dessen Passwort für die erste Anmeldung, mindestens 10 Zeichen |

Starten Sie dann den Server:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

Beim ersten Mal wird das Abbild auf Ihrem Rechner gebaut. Das kann eine Weile dauern. Danach antwortet der Server unter `http://localhost:8080`. Melden Sie sich als Administrator an und ändern Sie das Passwort.

> [!WARNING]
> In der Beispieldatei sind die Passwörter leer. Wählen Sie eigene, zum Beispiel mit `openssl rand -hex 24`. Ohne ein selbst gewähltes Administratorpasswort startet der Server nicht.

Der Server ist zunächst nur von dem Computer aus erreichbar, auf dem er läuft. Andere Geräte verbinden sich über einen Reverse Proxy, wie der nächste Abschnitt zeigt. Nur für einen Versuch im eigenen Netzwerk öffnen Sie ihn mit `CANTARA_BIND=0.0.0.0`. Passwörter werden dann unverschlüsselt übertragen.

## HTTPS mit einem Reverse Proxy

Stellen Sie einen Reverse Proxy mit TLS vor den Server. Ein Beispiel für nginx:

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name lieder.example.org;

    ssl_certificate     /etc/letsencrypt/live/lieder.example.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/lieder.example.org/privkey.pem;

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

Die Zeilen mit `Upgrade` werden für geteilte Präsentationen gebraucht. Setzen Sie außerdem in `deploy/.env`:

```ini
CANTARA_PUBLIC_URL=https://lieder.example.org
```

Beginnt die Adresse mit `https://`, geht der Server davon aus, dass ein Proxy davorsteht, und zählt Anmeldeversuche auch je Netzwerkadresse. Trifft das nicht zu, setzen Sie `CANTARA_BEHIND_PROXY=false`. Lassen Sie `CANTARA_BIND` auf der Vorgabe, damit der Port 8080 nicht zusätzlich von außen erreichbar ist.

## Mitglieder, Gruppen und Bibliotheken {#verwaltung}

Die Verwaltung öffnen Sie im Browser unter `/admin` oder im Programm mit *Verwalten* bei den Servereinstellungen.

1. **Bibliothek anlegen:** *Neue Bibliothek*, dann Dateien hinzufügen. Ein ZIP-Archiv wird als ganze Sammlung importiert.
2. **Gruppen bilden,** etwa „Technik“ und „Musikteam“. Eine Gruppe kann eine Leitung haben, die weitere Personen einlädt.
3. **Personen einladen:** Ohne eingerichteten E-Mail-Versand erhalten Sie einen Link zum Weitergeben. Er wird nur einmal angezeigt.
4. **Bibliothek freigeben,** für einzelne Personen oder Gruppen:

| Recht | Erlaubt |
|---|---|
| darf lesen | Lieder verwenden |
| darf ändern | zusätzlich bearbeiten und hochladen |
| darf auch freigeben | zusätzlich anderen Rechte geben |

Administratoren dürfen in ihrer Organisation immer alles. Rechte gelten für ganze Bibliotheken. Sollen nur wenige ein Lied sehen, gehört es in eine eigene Bibliothek.

### Vorgaben für die Organisation {#defaults}

Auf derselben Seite stellen Administratoren außerdem ein:

- *Geteilte Präsentationen*: was Mitglieder mit einer geteilten Präsentation dürfen, solange beim Teilen nichts anderes gewählt wird. Die Stufen erklärt [Einen Cantara-Server nutzen](handbook/server-use#order).
- *Maximale Dateigrößen*: in Megabyte für Lieder, Bilder, Videos und die übrigen Dateiarten. Ohne Angabe dürfen Lieder und Markdown-Texte 5 MB groß sein, alles andere so groß, wie es der Server zulässt.
- *Konten auf diesem Server*: nur für die Person, die den Server betreibt. Hier sperren Sie Konten und erstellen mit *Link für ein neues Passwort* einen Link für jemanden, der sein Passwort vergessen hat.

[Bibelübersetzungen](handbook/bible) legen Sie wie Lieder in eine Bibliothek. Sie stehen dann allen zur Verfügung, die diese Bibliothek lesen dürfen.

## Einladungen per E-Mail

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=geheim
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` verwendet Port 587, `tls` Port 465. Kann eine Nachricht nicht verschickt werden, bleibt die Einladung gültig, und Sie geben den Link von Hand weiter.

Mit eingerichtetem E-Mail-Versand bestätigen neue Nutzer außerdem ihre Adresse, und ein vergessenes Passwort lässt sich ohne Ihre Hilfe zurücksetzen.

## Anmeldung mit vorhandenen Konten (OpenID Connect)

Betreibt Ihre Gemeinde bereits eine zentrale Anmeldung wie Keycloak oder Authentik, verbinden Sie diese in der Verwaltung unter *Anmeldung über euer eigenes Verzeichnis*. Sie brauchen den Issuer, die Client-ID und gegebenenfalls das Client-Secret. Die angezeigte Rücksprungadresse tragen Sie beim Anbieter ein.

Auf Wunsch wird jeder Mitglied, der sich darüber anmeldet, auch ohne Einladung. Mit `CANTARA_PASSWORD_LOGIN=false` schalten Sie die Anmeldung mit Passwort ganz ab. Prüfen Sie vorher, dass die Anmeldung über den Anbieter funktioniert.

## Weitere Einstellungen

| Variable | Vorgabe | Bedeutung |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | Konten auch ohne Einladung zulassen |
| `CANTARA_ALLOW_SHARING` | `true` | Präsentationen über Links teilen |
| `CANTARA_SINGLE_TENANT` | `true` | eine Organisation je Server, `false` für mehrere |
| `CANTARA_DATA` | Docker-Volume | Verzeichnis für die Dateien, zum Beispiel `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 GiB | größte erlaubte Datei, [je Dateiart](#defaults) weiter begrenzbar |
| `CANTARA_MAX_ORGANISATION_BYTES` | unbegrenzt | Speicherplatz je Organisation |
| `CANTARA_SESSION_DAYS` | 30 | Tage bis zur Abmeldung eines unbenutzten Browsers |
| `CANTARA_PROGRAM_DAYS` | 180 | dasselbe für das installierte Programm |

Variablen für S3-Speicher beginnen mit `CANTARA_S3_`. Alle sind in [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example) erläutert.

## Datensicherung {#sicherung}

Eine vollständige Sicherung besteht aus der Datenbank und den Dateien. Beides gehört zusammen.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

Sichern Sie dazu das Verzeichnis aus `CANTARA_DATA`, das Docker-Volume oder den S3-Speicher. Bewahren Sie die Sicherung auf einem anderen Gerät auf, und üben Sie das Zurückspielen, bevor Sie es brauchen.

## Aktualisieren

Legen Sie zuerst eine Sicherung an. Dann:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

Änderungen an der Datenbank nimmt der Server beim Start selbst vor. Aktualisieren Sie die installierten Programme ungefähr zur gleichen Zeit, damit beide dieselben Dateiarten kennen.

## Für Entwickler

Jeder Server beschreibt seine Schnittstelle unter `/api/v1/docs`, das OpenAPI-Dokument liegt unter `/api/v1/openapi.json`. Zur Überwachung dienen `/healthz` und `/readyz`. Der Server steht unter der AGPL ab Version 3. Wer eine veränderte Fassung über das Netz anbietet, muss deren Quellcode zugänglich machen.
