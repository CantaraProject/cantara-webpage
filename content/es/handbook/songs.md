---
title: "Ver, crear y editar canciones"
linkTitle: "Editar canciones"
description: "La vista detallada, canciones nuevas a partir de texto pegado, partituras, transporte y números de himnario."
weight: 60
part: 3
---

Las canciones se ven y se editan en la vista detallada. Se abre con el botón *Vista detallada...*, en la parte inferior de la ventana de selección. *Selección* vuelve atrás.

{{< shot name="detail" alt="Vista detallada con partitura y tres botones marcados" >}}
1. *Editar* abre el editor.
2. *Añadir a la selección* incorpora la canción al programa.
3. *Exportar* crea una hoja con la canción u otro archivo, véase [Importar y exportar](handbook/import-export#songsheet).
{{< /shot >}}

Arriba cambia entre *Texto*, *Texto con acordes* y *Partitura*, según lo que contenga la canción. El tamaño de cada vista se puede ajustar.

### Texto con acordes {#chords}

{{< shot name="chords" alt="Canción en la vista detallada con los acordes sobre las sílabas" >}}
1. *Texto con acordes* muestra los acordes justo encima de las sílabas en las que se tocan.
{{< /shot >}}

Cantara calcula estos lugares a partir de las notas. Por eso una canción necesita acordes y melodía. Al transportarla, los acordes cambian con ella. La misma vista existe en la [consola del presentador](handbook/presenting#chords), en la [vista del equipo](handbook/network#teamview) y en las [diapositivas](handbook/song-slides).

## Crear una canción nueva {#new}

Para ello necesita una carpeta propia como repositorio o una biblioteca en un servidor.

1. En la vista detallada, haga clic en *Nuevo elemento* y elija *Canción*.
2. Escriba el título y elija dónde se guarda la canción.
3. Pegue la letra si ya la tiene.
4. En *Lo que se ha encontrado*, compruebe cómo ha entendido Cantara el texto y haga clic en *Crear*.

Cantara interpreta el texto pegado según estas reglas:

- Una línea en blanco separa las partes.
- Si una parte empieza con un número como `2.` o con `Verse 2`, es esa estrofa.
- Si empieza con `Refrain`, `Chorus` o `Bridge`, se clasifica como tal. Cantara solo reconoce estas palabras en inglés y alemán.
- Las líneas como `Author: …` o `Copyright: …` antes de la primera estrofa pasan a ser datos de la canción.

```text
Amazing Grace
Author: John Newton

1. Amazing grace, how sweet the sound
that saved a wretch like me!

2. 'Twas grace that taught my heart to fear,
and grace my fears relieved;
```

No se pierde nada. Si algo se ha clasificado mal, cámbielo después en el editor.

> [!WARNING]
> Muchas canciones recientes están protegidas por derechos de autor. En ese caso las iglesias necesitan una licencia, por ejemplo de CCLI, para proyectarlas o copiarlas.

## Editar una canción

En el editor añade estrofas, estribillo, puente y otras partes, las mueve o las quita, y agrega letras en otros idiomas. En *Órdenes* determina cómo se suceden las partes al cantar. Además del orden predeterminado puede haber alternativas con nombre propio, por ejemplo una versión corta.

Las canciones en formato `.song.yml` se pueden editar por completo. Para formatos anteriores, Cantara ofrece *Convertir a song.yml*. El original solo se borra cuando la conversión ha salido bien. Si se fuera a perder algo, la canción queda como estaba.

Si sale de una canción sin guardar, Cantara le pregunta qué hacer.

## Datos de la canción {#tags}

El autor, el compositor, los derechos y datos similares se llaman en Cantara **etiquetas**. Debajo de las que ya existen, escriba a la izquierda el nombre y a la derecha el valor, por ejemplo `composer` y `Johann Crüger`. Estos datos pueden aparecer en las diapositivas, véase [Diapositivas de canciones](handbook/song-slides#meta).

### Números en himnarios

Una etiqueta que empieza con `reference.` anota el número en un himnario:

| Etiqueta | Himnario | Búsqueda |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch (himnario protestante alemán) | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

La lista de himnarios conocidos se [mantiene en público](https://github.com/CantaraProject/song-repository-directory) y admite otros nuevos, también en español.

### Unificar nombres distintos {#tag-mapping}

En una colección el autor se llama `author` y en la siguiente `writer`. En *Configuración → Asignación de etiquetas* puede hacer que un nombre se lea como el otro. La regla solo rellena huecos, de modo que nunca sustituye un dato existente. Los archivos no cambian.

## Transportar {#transpose}

En la vista de partitura, los botones junto a *Tonalidad* mueven la canción un semitono cada vez. En principio esto vale solo para esa vista. Si marca *Mostrar siempre así*, Cantara recuerda la tonalidad de esa canción. El archivo no se modifica.

Para un solo culto es mejor elegir la tonalidad en el [programa](handbook/running-order#single). Todas las canciones transportadas de forma permanente figuran en la configuración, en *Partituras*, y allí se pueden restablecer.

## Jianpu, la notación numérica china {#jianpu}

En *Configuración → Partituras* se activa el jianpu (简谱). Sustituye el pentagrama en la vista detallada, la consola, la vista del equipo y las hojas impresas. Las diapositivas tienen su propio interruptor en la [configuración de diapositivas de canciones](handbook/song-slides). Así, el proyector puede mostrar el pentagrama y una tableta los números.

## Mover, copiar, unificar {#move}

En la sección *Repositorio* mueve o copia un elemento a otro repositorio en el que se pueda escribir, o lo sube a un servidor. Los archivos existentes no se sobrescriben.

Si hay dos versiones distintas de una canción, *Comparar* o *Unificar* las muestra una junto a otra. En cada diferencia elige la versión de la izquierda, la de la derecha o ambas.
