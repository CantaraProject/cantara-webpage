---
title: "Pasar de Cantara 2 a Cantara 3"
description: "Qué adopta Cantara 3 y qué ha cambiado respecto a la versión anterior."
weight: 130
part: 5
---

## Lo que ocurre automáticamente

Si al iniciarse por primera vez Cantara 3 encuentra una configuración de Cantara 2, se ajusta a ella y omite el asistente. Se adoptan:

- su carpeta de canciones,
- los colores, la letra, la alineación, los márgenes y la imagen de fondo, como diseño «Cantara 2»,
- la diapositiva de título, el avance, la línea de metadatos y los saltos de línea, como configuración de diapositivas de canciones «Cantara 2».

Una ventana muestra lo que se ha encontrado. El texto subrayado y el tachado ya no existen en Cantara 3.

> [!NOTE]
> La configuración solo se adopta la primera vez que se inicia. En Linux, una versión Flatpak solo encuentra los ajustes de otra versión Flatpak. En los demás casos, añada la carpeta de canciones a mano en [Repositorios](handbook/repositories).

## Sus archivos

Cantara 3 sigue leyendo los archivos `.song` y no los modifica por su cuenta. Ambas versiones pueden usar la misma carpeta. Pero no convierta canciones a `.song.yml` hasta que ya no necesite Cantara 2, porque el original se borra al hacerlo.

Los programas guardados en Cantara 2 con las extensiones `.songtex` y `.json` se abren con el botón *Importar...* de la ventana de selección.

## Lo que se llama o funciona de otra manera

| Cantara 2 | Cantara 3 |
|---|---|
| una carpeta de canciones | tantos [repositorios](handbook/repositories) como quiera |
| un estilo de presentación | varios [diseños](handbook/designs) y [configuraciones de diapositivas](handbook/song-slides) |
| `{author}` en la línea de metadatos (según la versión) | `{{author}}` |
| `{%author%}Author: {author}{%end%}` (según la versión) | `{{#if author}}Author: {{author}}{{/if}}` |
| segunda ventana para el control | [consola del presentador](handbook/presenting#console), también desde el teléfono |
| solo canciones | además pasajes bíblicos, imágenes, PDF, PowerPoint, vídeos y Markdown |
