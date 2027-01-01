---
title: "Importar y exportar"
description: "Guardar programas, exportar a PowerPoint y PDF, imprimir canciones e incorporar archivos."
weight: 90
part: 3
---

Ambos botones están en la parte inferior de la ventana de selección.

{{< shot name="import-export" alt="Barra inferior con Importar y Exportar" >}}
1. *Importar...* abre programas, diseños y archivos sueltos.
2. *Exportar...* guarda el programa actual en el formato que necesite.
{{< /shot >}}

## Guardar y exportar un programa {#export}

{{< shot name="export" alt="Cuadro de exportación con las categorías marcadas" >}}
1. Elija a la izquierda el tipo de exportación.
2. *Guardar como archivo...* escribe el archivo.
{{< /shot >}}

| Categoría | Resultado | Adecuado para |
|---|---|---|
| Selección de Cantara | `.cantara.zip` con todos los archivos, diseños y ajustes | guardar, hacer copias, compartir |
| Texto con marcado | letras como texto simple, Markdown, formato de Telegram o plantilla propia | hojas del culto y mensajes |
| Partitura | partituras como archivos LilyPond o ABC, uno por canción | programas de edición musical |
| PowerPoint | `.pptx` con el diseño elegido | presentar sin Cantara |
| PDF | una página por diapositiva, solo en la aplicación instalada | imprimir y enviar |

**Selección de Cantara** es el formato adecuado si prepara el sábado y presenta el domingo. El archivo contiene todo lo necesario y se abre en cualquier ordenador con Cantara 3. Para Cantara 2, el mismo cuadro ofrece los formatos `.songtex` y `.json`, que solo admiten canciones.

Al exportar a **PowerPoint**, las diapositivas de archivos `.pptx` existentes se conservan con sus animaciones. Si tienen otro formato de página o proceden de un archivo `.odp`, se insertan como imágenes.

Los acordes sobre el texto no aparecen ni en la exportación a PowerPoint ni en el PDF de las diapositivas, que solo contienen el texto. Los pasajes bíblicos se guardan con su texto completo. Por eso también se pueden mostrar en un ordenador que no tenga la traducción.

### Plantillas de texto propias

Con *Plantilla propia (Handlebars)* decide usted mismo la forma del texto:

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## Imprimir una canción {#songsheet}

Abra la canción en la [vista detallada](handbook/songs) y haga clic en *Exportar*.

{{< shot name="detail-export" alt="Cuadro para exportar una sola canción" >}}{{< /shot >}}

*PDF con partitura* y *PDF sin partitura* crean páginas listas para imprimir. Puede elegir el tamaño de página, la orientación y el tamaño de las notas. Se usa la tonalidad en la que está viendo la canción. Si LilyPond está instalado en su ordenador, Cantara ofrece además *PDF con LilyPond*. *Archivo de origen* entrega el archivo sin cambios.

## Importar {#import}

*Importar...* y arrastrar un archivo a la ventana llevan al mismo resultado. Cantara reconoce por sí mismo qué contiene.

### Abrir un programa

Antes de abrirlo, Cantara muestra lo que hay en el archivo: cuántos elementos ya tiene, cuántos son nuevos y cuáles faltan. Entonces decide:

- **Añadir los elementos que faltan a mis repositorios** guarda las canciones y archivos nuevos de forma permanente en una carpeta de su elección. Con *Solo para esta sesión*, su colección no se modifica.
- **Añadir también los diseños de presentación y la configuración de diapositivas de canciones** los incorpora a su propia lista. Aun sin este paso, el programa tiene el aspecto que le dio su autor.

Los archivos existentes no se sobrescriben.

### Incorporar archivos sueltos

Con canciones, imágenes y otros archivos, Cantara pregunta si deben añadirse a una colección. Si responde que no, pertenecen solo al programa actual.

En la vista detallada también sirve *Nuevo elemento*. En *Archivos existentes* puede elegir varios archivos a la vez. Cantara los copia, y los originales se quedan donde están.

### Desde otros programas

- **CCLI SongSelect:** Descargue el archivo de texto, cambie la extensión a `.ccli` y póngalo en su carpeta de canciones.
- **SongBeamer:** Cantara lee directamente los archivos `.sng`. Cópielos en su carpeta de canciones.
- **Letras de internet:** Péguelas como se describe en [Crear una canción nueva](handbook/songs#new).
