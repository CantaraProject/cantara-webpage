---
title: "Preparar el programa"
linkTitle: "El programa"
description: "Buscar canciones, añadir imágenes, vídeos, PDF y PowerPoint, y ajustar cada elemento por separado."
weight: 4
part: 2
---

La ventana de selección tiene tres zonas: a la izquierda la biblioteca, en el centro el programa y a la derecha las opciones de presentación. En una pantalla estrecha están una junto a otra, y se pasa de una a otra deslizando el dedo.

## Buscar {#search}

No hace falta hacer clic antes en el campo de búsqueda. Simplemente empiece a escribir.

{{< shot name="search" alt="Búsqueda de «sweet the sound» con los resultados" >}}
1. Se busca en títulos, letras, archivos PDF y textos Markdown. Los pequeños errores al escribir el título no importan.
2. Aquí, un verso lleva a la canción buscada. También se encuentran los números de himnario, si están [anotados en la canción](handbook/songs#tags).
{{< /shot >}}

Con <kbd>↓</kbd> y <kbd>↑</kbd> recorre los resultados, y con <kbd>Intro</kbd> añade el que está marcado. <kbd>Alt</kbd> junto con una cifra toma el resultado de ese número, y <kbd>Esc</kbd> vacía el campo.

## Los tipos de contenido

Los símbolos del borde izquierdo alternan entre canciones, imágenes, vídeos, archivos PDF, presentaciones y textos Markdown. Todo se añade de la misma manera, con un clic.

Los archivos que no están en ningún repositorio se arrastran desde el gestor de archivos a la ventana. En ese caso pertenecen solo al programa actual y desaparecen al cerrar Cantara. Para conservarlos, use [*Importar...*](handbook/import-export#import).

Al hacer clic con el botón derecho en un elemento puede abrirlo en la vista detallada o ver información del archivo.

## Ajustar toda la presentación

{{< shot name="general" alt="Zona General con la elección del diseño, las vistas y la vista del equipo marcadas" >}}
1. En *General* elige el [diseño](handbook/designs) y la [configuración de diapositivas](handbook/song-slides) para todos los elementos.
2. *Editar vistas…* determina qué se muestra en qué pantallas y direcciones. Lo explica el capítulo [Otros dispositivos de la red](handbook/network#views).
3. *Abrir la vista del equipo* muestra la partitura y la letra de todos los elementos, también para ensayar antes de la presentación.
{{< /shot >}}

## Ajustar un solo elemento {#single}

Haga clic en un elemento del programa. La zona *Específico* muestra entonces lo que puede ajustar solo para él.

{{< shot name="song-options" alt="Zona Específico con las estrofas de una canción" >}}
1. Todo lo que hay en *Específico* vale solo para el elemento marcado y en ese lugar del programa.
2. Desmarque las estrofas que no se vayan a cantar.
{{< /shot >}}

Para las canciones hay además:

- **Idiomas:** qué idiomas de una canción multilingüe aparecen y en qué orden.
- **Texto y notas:** solo texto, partitura y texto, o también acordes. Si una canción no tiene partitura, aparece el texto.
- **Tonalidad:** más alta o más baja, por semitonos.

Para todos los elementos puede ajustar:

- **Diseño de presentación:** La opción *Predeterminado* usa lo elegido en *General*.
- **Transición de diapositivas:** fundido, deslizamiento, ampliación o metamorfosis, en la que una diapositiva se transforma en la siguiente.
- **Avanzar automáticamente:** Indique los segundos por diapositiva y si después de la última sigue el elemento siguiente o vuelve a empezar el actual. Con una imagen por anuncio se obtiene un bucle continuo para antes del culto.

## Archivos PDF

Cada página se convierte en una diapositiva. Si solo quiere mostrar una parte, indíquela en *Específico*, en el campo *Páginas*, por ejemplo `1-4`, `1,3-5` o `1-3+6`. Si el campo está vacío, se muestra todo el documento.

## PowerPoint y LibreOffice {#powerpoint}

Cantara muestra por sí mismo las presentaciones en formato `.pptx` y `.odp`. No hace falta tener instalado PowerPoint ni LibreOffice. Las animaciones se reproducen: *Siguiente* ejecuta primero el siguiente efecto y pasa de diapositiva cuando ya no queda ninguno.

Algunas cosas no se reproducen:

- Vídeos y sonido dentro de una diapositiva. En su lugar aparece una imagen fija.
- Efectos que empiezan al hacer clic en un objeto determinado, y cambios de color.
- Diapositivas que avanzan solas después de un tiempo fijado.
- El antiguo formato `.ppt`. Guarde antes esos archivos como `.pptx`.

> [!TIP]
> Antes del culto, recorra entera en Cantara cualquier presentación que le hayan entregado. El diseño incluido «Negro sin bordes» la muestra hasta el borde de la pantalla.

## Imágenes y vídeos

En los vídeos, elija en *Específico* si empiezan solos y si se repiten. La consola del presentador tiene botones para reproducir, pausar, avanzar, retroceder y ajustar el volumen.

MP4 y WebM son los formatos seguros. Los archivos con las extensiones `.mkv`, `.avi` o `.wmv` no se ofrecen.

## Textos breves con Markdown {#markdown}

Para un anuncio o un versículo no necesita ningún archivo. Abra a la izquierda los textos Markdown, escriba en el campo *Añadir texto Markdown* y haga clic en *Añadir a la selección*. Una línea con tres guiones empieza una diapositiva nueva:

```markdown
# Bienvenidos

El culto empieza a las **10:00**.

---

## Después del culto

- Café en el vestíbulo
- Ensayo del coro a las 12:00
```
