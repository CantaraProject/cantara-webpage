---
title: "Configurar repositorios de canciones"
linkTitle: "Repositorios de canciones"
description: "Añadir carpetas, colecciones públicas, GitHub y archivos ZIP como repositorios."
weight: 30
part: 1
---

Cantara lee canciones y otros archivos de **repositorios**. Un repositorio puede ser una carpeta de su ordenador o una colección en internet. Puede usar tantos como quiera a la vez. En la ventana de selección, todo su contenido aparece en una lista común.

Los repositorios se gestionan en *Configuración → Repositorios*.

{{< shot name="sources" alt="Configuración, sección Repositorios, con cuatro botones marcados" >}}
1. *Añadir repositorio remoto* incorpora un archivo ZIP mediante su dirección de internet.
2. *Añadir repositorios públicos* muestra colecciones ya preparadas de canciones de dominio público.
3. *Añadir repositorio de GitHub* incorpora una colección de GitHub.
4. *Actualizar repositorios* vuelve a leer todos los repositorios y descarga de nuevo las colecciones remotas.
{{< /shot >}}

La aplicación instalada tiene aquí además el botón *Añadir carpeta*.

## Una carpeta de su ordenador

Lo más sencillo es una carpeta normal. Haga clic en *Añadir carpeta* y elíjala. Cantara encuentra todos los archivos legibles que contiene, también en subcarpetas de hasta seis niveles.

Cantara solo puede escribir en una carpeta de este tipo o en una biblioteca de un [servidor de Cantara](handbook/server-use). Si quiere crear canciones propias, necesita por tanto al menos uno de estos repositorios.

> [!TIP]
> Si la carpeta está en un almacenamiento en la nube como Nextcloud, todos los ordenadores de su iglesia tienen las mismas canciones.

## Colecciones públicas

Actualmente hay dos colecciones: canciones espirituales en alemán, en su mayoría de los himnarios Evangelisches Gesangbuch y Glaubenslieder, e himnos en inglés. La lista se mantiene aparte de la aplicación y puede crecer sin que usted tenga que actualizar Cantara.

Las canciones que contienen deben ser de dominio público. De ello responden quienes mantienen cada colección. Compruebe los derechos antes de difundir una canción.

## GitHub y archivos ZIP

Para un repositorio de GitHub, escriba `owner/name` (propietario y nombre) o la dirección completa. Si es privado, Cantara pide además un token de acceso personal. Si es público, deje ese campo vacío.

Para un archivo ZIP basta con su dirección.

Ambos tipos se guardan en su dispositivo y por eso funcionan también sin internet. Sus archivos no se pueden modificar. Para editar una canción, cópiela a una carpeta propia, como se describe en [Editar canciones](handbook/songs#move).

## Archivos que reconoce Cantara {#filetypes}

| Contenido | Extensiones |
|---|---|
| Canciones | `.song`, `.song.yml`, `.song.yaml`, `.ccli` (CCLI SongSelect), `.sng` (SongBeamer) |
| Imágenes | `.png`, `.jpg`, `.jpeg` |
| Vídeos | `.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov` |
| Archivos de presentación | `.pdf`, `.pptx`, `.ppsx`, `.pptm`, `.ppsm`, `.potx`, `.odp`, `.otp` |
| Markdown | `.md` |
| [Traducciones de la Biblia](handbook/bible) | `.bible.json`, `.osis`, `.osis.xml`, `.usfm`, `.sfm`, `_usfm.zip`, `.usfm.zip` |

Los archivos de CCLI SongSelect suelen descargarse con la extensión `.txt`. Cámbiela por `.ccli` para que Cantara los encuentre.

## Los símbolos de la lista

Junto a cada entrada ve dónde está guardada: en este dispositivo, en la nube o en ambos sitios. Una clave de sol señala las canciones con partitura. Si la misma canción está en varios repositorios, Cantara la muestra una sola vez siempre que es posible.
