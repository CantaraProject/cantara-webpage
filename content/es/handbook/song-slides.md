---
title: "Diapositivas de canciones: cómo se reparte la letra"
linkTitle: "Diapositivas de canciones"
description: "Líneas por diapositiva, varios idiomas, partitura, diapositiva de título y datos de la canción."
weight: 80
part: 3
---

La **configuración de diapositivas de canciones** determina cómo una canción se convierte en diapositivas. Está en *Configuración → Configuración de diapositivas de canciones*. Con *Duplicar* puede crear varias, por ejemplo «Cuatro líneas» y «Español e inglés», y elegir la adecuada en la ventana de selección.

## Los interruptores más importantes

{{< shot name="slide-settings" alt="Configuración de diapositivas de canciones con tres interruptores marcados" >}}
1. *Mostrar diapositiva de título* empieza cada canción con una diapositiva que solo contiene el título.
2. *Mostrar avance* muestra en pequeño las primeras líneas de la diapositiva siguiente, para que la congregación sepa cómo continúa.
3. *Diapositiva vacía al final* deja el fondo hasta que empieza el elemento siguiente.
{{< /shot >}}

**Máximo de líneas por diapositiva** divide las estrofas largas. Si el campo está vacío, cada estrofa aparece completa en una diapositiva. En salas grandes dan buen resultado cuatro líneas.

## Idiomas y partitura

En *Disposición* elige una de tres posibilidades:

- **Un idioma:** Si no indica nada más, Cantara usa el idioma predeterminado de la canción. Un código como `en` o `zh` fija otro (`es` para el español).
- **Varios idiomas:** Los textos aparecen uno debajo de otro, todos los que haya o solo los que indique.
- **Partitura e idiomas:** Usted compone línea por línea lo que aparece. La partitura incluye la letra del primer idioma, y los demás siguen debajo.

Si a una canción le falta el idioma deseado, Cantara muestra el predeterminado. El interruptor del jianpu sustituye en las diapositivas el pentagrama por números.

Con el interruptor *Texto con acordes*, las diapositivas muestran los acordes sobre las sílabas. Normalmente no es para el proyector, sino para una pantalla de la banda: cree para ello una configuración de diapositivas propia y asígnela a la [vista](handbook/network#views) adecuada.

### Ejemplo: español e inglés juntos {#bilingual}

1. Seleccione una configuración, haga clic en *Duplicar* y llame a la copia «Español e inglés».
2. En *Disposición*, elija *Varios idiomas* e indique `es` y `en` en ese orden.
3. Ponga *Máximo de líneas por diapositiva* en 2. Cada diapositiva tendrá así dos líneas en cada idioma.
4. En la ventana de selección, elija esta configuración en *General*.

La canción debe contener la letra en ambos idiomas. [Editar canciones](handbook/songs) y [Los formatos de canción](handbook/song-format) explican cómo añadir el segundo.

## Datos de la canción: autor, derechos y más {#meta}

La *Plantilla de metainformación* determina qué datos de la canción aparecen. El nombre de una [etiqueta](handbook/songs#tags) va entre llaves dobles:

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

En una canción de autor conocido, el resultado es «Amazing Grace (John Newton)»; si no, solo «Amazing Grace». Con `{{#if …}}` se evitan los paréntesis vacíos. Una plantilla puede tener varias líneas:

```handlebars
{{#if author}}Letra: {{author}}{{/if}}
{{#if composer}}Música: {{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}N.º de canción CCLI {{ccli_song_number}}{{/if}}
```

La vista previa contigua muestra el resultado con un ejemplo. Debajo elige si los datos aparecen en todas las diapositivas, en la del título, en la primera o en la última.

> [!TIP]
> En las canciones con licencia de CCLI suele ser obligatorio indicar el título, los autores, los derechos y su número de licencia. Como ese número no cambia, escríbalo directamente como texto en la plantilla.

## Compartir la configuración

*Exportar...* guarda un archivo con la extensión `.cantara-slides.json`. También se abre con *Importar...* en la ventana de selección.
