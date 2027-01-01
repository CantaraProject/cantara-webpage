---
title: "Mostrar y leer pasajes bíblicos"
linkTitle: "Pasajes bíblicos"
description: "Añadir traducciones, incluir pasajes bíblicos en el programa, comparar traducciones y leer la Biblia."
weight: 45
part: 2
---

Un pasaje bíblico es un elemento propio del programa. Cantara reparte el texto por sí mismo en diapositivas y puede mostrarlo en varias traducciones a la vez.

## Añadir una traducción {#add}

Cantara no incluye ninguna Biblia. Al menos una traducción se configura una sola vez en *Configuración → Biblia*.

{{< shot name="bible-settings" alt="Configuración, sección Biblia, con las traducciones instaladas y el catálogo" >}}
1. *Añadir desde un archivo (USFM, OSIS o JSON)* lee un archivo que ya tenga.
2. Esta lista contiene más de 30 traducciones de eBible.org que se pueden distribuir, entre ellas la Reina-Valera 1909.
3. *Descargar* obtiene la traducción seleccionada.
{{< /shot >}}

En el programa instalado, la traducción queda disponible al momento. En el navegador solo se descarga el archivo. Añádalo después con el primer botón.

Si tiene una carpeta propia o una biblioteca en un [servidor de Cantara](handbook/server-use), con *Añadir las traducciones nuevas a* puede guardar la traducción también allí. Las traducciones que estén en sus [repositorios](handbook/repositories#filetypes) las encuentra Cantara sin hacer nada más.

> [!WARNING]
> La mayoría de las traducciones recientes están protegidas por derechos de autor. Aclare con la editorial si puede guardar el texto y mostrarlo en el culto.

## Incluir un pasaje bíblico en el programa {#choose}

{{< shot name="bible" alt="Ventana de selección con la Biblia abierta" >}}
1. El símbolo del libro, a la izquierda, abre la Biblia.
2. Escriba el pasaje, por ejemplo `Juan 15:1-8`, y pulse <kbd>Enter</kbd>. O elija libro, capítulo y versículos en las listas de debajo.
3. Marque las traducciones. Si son varias, un número indica el orden.
4. Más abajo decide la disposición y los datos. *Añadir pasaje* incluye entonces el pasaje en el programa.
{{< /shot >}}

Estos datos son posibles:

- **Disposición:** *Una al lado de la otra* es adecuado para comparar, *Una debajo de la otra* deja más espacio para líneas largas.
- **Procedencia:** *Mostrar la referencia* y *Mostrar el nombre de la traducción* se activan por separado, igual que los números de versículo.
- *Máximo de versículos por diapositiva*: si deja el campo vacío, Cantara adapta la cantidad al espacio.
- **Título:** aparece en una diapositiva propia antes del texto, por ejemplo «Lectura».
- **Encabezado:** aparece encima del texto en cada diapositiva.

Todo, salvo el pasaje mismo, se puede cambiar más tarde en la sección *Específico*. Para otro pasaje, quite el elemento y añada uno nuevo.

## Cómo se reparte el texto {#slides}

{{< shot name="plain-bible" alt="Diapositiva con un pasaje bíblico en dos traducciones, una al lado de la otra" >}}{{< /shot >}}

Cantara calcula cuánto cabe en una diapositiva a partir del tamaño de letra y los márgenes del [diseño](handbook/designs). Procura cortar al final de un párrafo o de una frase, y todas las traducciones cambian en el mismo versículo. Si quiere menos texto en cada diapositiva, elija una letra más grande o limite el número de versículos.

No todas las Biblias cuentan los versículos igual. Muchas ediciones alemanas cuentan también el título de un salmo; las inglesas, no. Aun así, Cantara pone el mismo texto uno junto al otro e indica para cada traducción su propia numeración, por ejemplo *Psalm 51,3* junto a *Psalm 51:1*.

## Leer la Biblia y comparar traducciones {#read}

{{< shot name="bible-read" alt="Vista detallada con un capítulo de la Biblia en dos traducciones" >}}
1. En la vista detallada, elija una traducción y después libro y capítulo. Al final del texto pasa al capítulo siguiente.
2. *Comparar* pone otras traducciones al lado.
{{< /shot >}}

El tamaño de letra se puede ajustar. La lectura no cambia nada en la presentación en curso.

## Conviene saber

- El programa guardado contiene el texto del pasaje. También aparece en un ordenador que no tenga esa traducción.
- La búsqueda de texto de la ventana de selección no busca en la Biblia.
- Cantara no muestra notas, referencias cruzadas ni los libros deuterocanónicos.
