---
title: "Gestionar un servidor de Cantara"
linkTitle: "Gestionar un servidor"
description: "Instalación con Docker, HTTPS, miembros y permisos, inicio de sesión, correo y copias de seguridad."
weight: 120
part: 4
---

Este capítulo es para quienes administran un servidor. Conviene estar familiarizado con la línea de órdenes y con Docker.

## Requisitos

- un servidor con Docker y Docker Compose
- un dominio propio con certificado, para funcionar con HTTPS
- espacio suficiente para los archivos, sobre todo para los vídeos

El servidor guarda usuarios, versiones y programas en PostgreSQL. Las canciones y demás archivos están en un directorio o en un almacenamiento compatible con S3.

## Instalación con Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

Abra `deploy/.env` e indique al menos estos valores:

| Variable | Significado |
|---|---|
| `POSTGRES_PASSWORD` | contraseña de la base de datos, solo letras y cifras |
| `CANTARA_PUBLIC_URL` | dirección en la que se accede al servidor, sin barra al final |
| `CANTARA_TENANT_NAME` | nombre de su iglesia |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | correo del primer administrador |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | su contraseña para el primer inicio de sesión, al menos 10 caracteres |

Después inicie el servidor:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

La primera vez, la imagen se construye en su máquina, lo que puede tardar un rato. Después el servidor responde en `http://localhost:8080`. Inicie sesión como administrador y cambie la contraseña.

> [!WARNING]
> En el archivo de ejemplo las contraseñas están vacías. Elija las suyas, por ejemplo con `openssl rand -hex 24`. Sin una contraseña de administrador elegida por usted, el servidor no arranca.

Al principio solo se puede acceder al servidor desde el ordenador en el que funciona. Los demás dispositivos se conectan a través de un proxy inverso, como muestra el apartado siguiente. Solo para una prueba en la propia red, ábralo con `CANTARA_BIND=0.0.0.0`. Las contraseñas se transmiten entonces sin cifrar.

## HTTPS con un proxy inverso

Ponga delante del servidor un proxy inverso con TLS. Un ejemplo para nginx:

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

Las líneas con `Upgrade` hacen falta para las presentaciones compartidas. Ponga además en `deploy/.env`:

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
```

Si la dirección empieza por `https://`, el servidor supone que hay un proxy delante y cuenta los intentos de inicio de sesión también por dirección de red. Si no es así, ponga `CANTARA_BEHIND_PROXY=false`. Deje `CANTARA_BIND` en su valor predeterminado para que el puerto 8080 no sea accesible también desde fuera.

## Miembros, grupos y bibliotecas {#admin}

La administración se abre en el navegador en `/admin`, o en la aplicación con *Administrar* en la configuración del servidor.

1. **Crear una biblioteca:** *Nueva biblioteca*, y después añadir archivos. Un archivo ZIP se importa como colección completa.
2. **Formar grupos,** por ejemplo «Técnica» y «Música». Un grupo puede tener un responsable que invite a otras personas.
3. **Invitar a personas:** Si no se ha configurado el correo, recibe un enlace para compartir. Solo se muestra una vez.
4. **Compartir una biblioteca** con personas o grupos:

| Permiso | Permite |
|---|---|
| puede leer | usar las canciones |
| puede modificar | además editar y subir |
| también puede compartir | además dar permisos a otros |

Los administradores siempre pueden hacerlo todo en su organización. Los permisos valen para bibliotecas enteras. Si solo unas pocas personas deben ver una canción, póngala en una biblioteca propia.

### Valores para la organización {#defaults}

En la misma página, los administradores configuran además:

- *Presentaciones compartidas*: lo que pueden hacer los miembros con una presentación compartida mientras no se elija otra cosa al compartir. Los niveles se explican en [Usar un servidor de Cantara](handbook/server-use#order).
- *Tamaño máximo de los archivos*: en megabytes, para canciones, imágenes, vídeos y los demás tipos de archivo. Si no se indica nada, las canciones y los textos Markdown pueden ocupar 5 MB, y todo lo demás, lo que permita el servidor.
- *Cuentas de este servidor*: solo para la persona que administra el servidor. Aquí bloquea cuentas y crea con *Enlace para una contraseña nueva* un enlace para quien haya olvidado su contraseña.

Las [traducciones de la Biblia](handbook/bible) se guardan en una biblioteca, igual que las canciones. Quedan disponibles para todos los que pueden leer esa biblioteca.

## Invitaciones por correo electrónico

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` usa el puerto 587 y `tls` el 465. Si un mensaje no se puede enviar, la invitación sigue siendo válida y usted entrega el enlace a mano.

Con el envío de correo configurado, los usuarios nuevos confirman además su dirección, y una contraseña olvidada se puede restablecer sin su ayuda.

## Inicio de sesión con cuentas existentes (OpenID Connect)

Si su iglesia ya tiene un inicio de sesión central como Keycloak o Authentik, conéctelo en la administración, en *Inicio de sesión mediante su propio directorio*. Necesita el emisor (issuer), el ID de cliente y, en su caso, el secreto del cliente. Registre en el proveedor la dirección de redirección que se muestra.

Si lo desea, quien inicie sesión por esa vía se convierte en miembro incluso sin invitación. Con `CANTARA_PASSWORD_LOGIN=false` desactiva por completo el inicio de sesión con contraseña. Compruebe antes que el acceso mediante el proveedor funciona.

## Otros ajustes

| Variable | Valor inicial | Significado |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | permitir cuentas también sin invitación |
| `CANTARA_ALLOW_SHARING` | `true` | compartir presentaciones mediante enlaces |
| `CANTARA_SINGLE_TENANT` | `true` | una organización por servidor, `false` para varias |
| `CANTARA_DATA` | volumen de Docker | directorio de los archivos, por ejemplo `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 GiB | tamaño máximo de un archivo, se puede limitar más [por tipo de archivo](#defaults) |
| `CANTARA_MAX_ORGANISATION_BYTES` | sin límite | espacio por organización |
| `CANTARA_SESSION_DAYS` | 30 | días hasta cerrar la sesión de un navegador sin uso |
| `CANTARA_PROGRAM_DAYS` | 180 | lo mismo para la aplicación instalada |

Las variables del almacenamiento S3 empiezan por `CANTARA_S3_`. Todas se explican en [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example).

## Copias de seguridad {#backup}

Una copia completa consta de la base de datos y de los archivos. Ambas cosas van juntas.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

Copie además el directorio de `CANTARA_DATA`, el volumen de Docker o el almacenamiento S3. Guarde la copia en otro dispositivo y ensaye la restauración antes de necesitarla.

## Actualizar

Haga primero una copia de seguridad. Después:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

El servidor realiza por sí mismo los cambios en la base de datos al iniciarse. Actualice las aplicaciones instaladas más o menos al mismo tiempo, para que ambas partes conozcan los mismos tipos de archivo.

## Para desarrolladores

Cada servidor describe su interfaz en `/api/v1/docs`; el documento OpenAPI está en `/api/v1/openapi.json`. Para la supervisión sirven `/healthz` y `/readyz`. El servidor se publica bajo la AGPL, versión 3 o posterior. Quien ofrezca por la red una versión modificada debe poner a disposición su código fuente.
