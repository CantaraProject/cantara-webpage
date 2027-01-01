---
title: "Ejemplos prácticos"
linkTitle: "Ejemplos prácticos"
description: "Grupo en casa, culto con anuncios en bucle, equipo de música, iglesia bilingüe y preparación en equipo."
weight: 55
part: 2
---

Este capítulo muestra con situaciones típicas cómo se combinan las funciones de Cantara. Cada ejemplo es independiente. Cambie lo que en su iglesia sea distinto.

| Situación | Qué necesita |
|---|---|
| [Cantar de forma espontánea en un grupo en casa](#homegroup) | un portátil y un televisor o los teléfonos de los participantes |
| [Un culto completo](#service) | un ordenador y un proyector |
| [Los músicos tocan con la vista del equipo](#musicians) | además, wifi y tabletas |
| [Culto en dos idiomas](#bilingual) | canciones en varios idiomas |
| [Preparar en equipo y mostrar en una segunda sala](#team) | un servidor de Cantara |

## Cantar de forma espontánea en un grupo en casa {#homegroup}

*Ocho personas están en la sala de estar. Nadie ha preparado canciones y cada uno puede pedir una. Uno de ellos toca la guitarra.*

**Antes, una sola vez:** Añada una [colección de canciones](handbook/repositories). Se guarda en el portátil y está disponible también sin internet. Elija un diseño tranquilo, para un televisor pequeño por ejemplo *Letra grande*.

**Durante la reunión:**

1. Conecte el televisor, añada la primera canción e inicie la presentación.
2. Cuando alguien pida una canción, haga clic en *Editar selección* en la consola. Mientras tanto, la canción actual permanece en el televisor.
3. Escriba algunas palabras del título o de la letra, o el número del himnario. <kbd>Enter</kbd> incluye el resultado en el programa.
4. Haga clic en *Actualizar presentación* y vuelva a la consola. Un clic en la canción nueva la muestra.

{{< shot name="plain-search" alt="Búsqueda de una canción pedida" >}}{{< /shot >}}

**Para la guitarra**, active *Texto con acordes* en la consola. Los acordes aparecen entonces en el portátil; en el televisor, solo el texto. Si una canción es demasiado aguda, cambie su *Tonalidad* en el programa, en *Específico*. Los acordes cambian con ella.

**Sin televisor** también funciona: active *Para ver* y comparta la dirección. Todos los que estén en la misma wifi leen entonces en sus teléfonos. Lo describe [Otros dispositivos de la red](handbook/network).

## Un culto completo {#service}

*Antes de empezar se muestran anuncios y publicidad del campamento de verano. En el culto se alternan canciones, lectura, liturgia hablada y predicación. Después vuelven los anuncios.*

{{< shot name="service" alt="Programa de un culto, con el avance automático de los anuncios marcado" >}}
1. El programa contiene todo en el orden correcto, con los anuncios al principio y al final.
2. Los anuncios avanzan solos y vuelven a empezar una y otra vez.
{{< /shot >}}

| Parte | Elemento | Ajuste |
|---|---|---|
| Antes del culto | archivo de presentación con anuncios y publicidad | avanza solo, se repite |
| Bienvenida, oraciones, credo | texto Markdown | |
| Canciones | canciones | estrofas y tonalidad según convenga |
| Lectura bíblica | pasaje bíblico | título «Lectura», números de versículo |
| Predicación | archivo de presentación: PDF, PowerPoint o LibreOffice | diseño *Negro sin bordes* |
| Después del culto | los mismos anuncios otra vez | avanza solo, se repite |

### Los anuncios en bucle {#loop}

1. Prepare los anuncios en PowerPoint o LibreOffice, una diapositiva por anuncio. También sirve un PDF.
2. Añada el archivo como primer elemento del programa.
3. En la sección *Específico*, active *Avanzar automáticamente*. Escriba por ejemplo 10 en *Segundos por diapositiva* y elija *Reiniciar el capítulo actual* en *Después de la última diapositiva*.
4. Haga clic en el archivo de la biblioteca por segunda vez. Así estará también al final del programa. Ajuste allí lo mismo, porque cada elemento tiene sus propios ajustes.

Inicie la presentación media hora antes. El bucle continúa hasta que haga clic en el elemento siguiente, a la izquierda de la consola. Tras la bendición, haga clic de la misma manera en los anuncios del final.

### Textos litúrgicos con Markdown {#liturgy}

Para las partes habladas no necesita ninguna presentación. Escríbalas [como texto Markdown](handbook/running-order#markdown). Tres guiones empiezan una diapositiva nueva; dos espacios al final de la línea, una línea nueva:

```markdown
## Credo

Creo en Dios,  
Padre todopoderoso,  
creador del cielo y de la tierra.

---

Creo en Jesucristo,  
su único Hijo, nuestro Señor…
```

Los textos que se usan cada semana guárdelos como archivos `.md` en su carpeta de canciones. Entonces basta un clic.

### Lectura y predicación {#sermon}

La lectura se añade como [pasaje bíblico](handbook/bible). Las diapositivas de la predicación se arrastran como archivo a la ventana. Repáselas una vez antes, porque [no todos los efectos](handbook/running-order#powerpoint) se reproducen. Para que canciones, lectura y predicación tengan cada una su aspecto, establezca el [diseño según el tipo de contenido](handbook/designs).

{{< shot name="service-console" alt="Consola del presentador con todas las partes del culto" >}}
1. A la izquierda están todas las partes del culto. Así salta del bucle a la parte siguiente.
{{< /shot >}}

Guarde el programa terminado como [`.cantara.zip`](handbook/import-export#export). Para el domingo siguiente, ábralo de nuevo y cambie solo las canciones, la lectura y la predicación.

## Los músicos tocan con la vista del equipo {#musicians}

*El proyector muestra la letra. El pianista necesita la partitura, el guitarrista los acordes, los cantantes quieren ver texto o melodía. Todos han traído una tableta o un teléfono.*

1. En el ordenador, abra *Mostrar y controlar en otros dispositivos* y active *Para tocar y cantar (vista del equipo)*. Ponga una contraseña si también hay invitados en la wifi.
2. Los músicos abren en el navegador la dirección indicada, por ejemplo `http://192.168.1.20:8420/teamview`, y la guardan como marcador.
3. Cada uno elige su vista y su tamaño. El dispositivo recuerda ambas cosas.

| Tarea | Vista adecuada |
|---|---|
| Piano, órgano, instrumentos melódicos | *Partitura*, *Como se canta* |
| Guitarra, bajo | *Texto con acordes*, columnas estrechas |
| Canto | *Texto* o *Partitura*, *Compacto* |
| Técnica, dirección | *Vista general* |

{{< shot name="plain-chords" alt="Vista del equipo con acordes sobre el texto" >}}{{< /shot >}}

**En el culto**, *Seguir la presentación* permanece activado. La vista pasa entonces sola a la canción siguiente y enmarca en rojo la estrofa actual. Quien quiera mirar ya la canción siguiente, simplemente avanza. Con ello termina la sincronización en ese dispositivo y en el proyector no cambia nada. El interruptor devuelve al lugar actual.

**Las estrofas y la tonalidad** se toman del programa. Si allí omite la estrofa 3 o baja un tono una canción, lo ven todos los músicos.

**Para el ensayo**, inicie la presentación como el domingo. En el propio ordenador, *Abrir la vista del equipo* muestra el programa también sin una presentación en curso.

> [!TIP]
> Desactive en las tabletas el bloqueo automático de pantalla y traiga cables de carga. Quien también deba pasar las diapositivas recibe la dirección de la consola en lugar de la vista del equipo.

## Culto en dos idiomas {#bilingual}

*Una parte de la iglesia habla español, otra inglés.*

- **Canciones:** Cree una configuración de diapositivas que muestre [ambos idiomas uno debajo del otro](handbook/song-slides#bilingual).
- **Lectura:** Marque dos traducciones en el [pasaje bíblico](handbook/bible#choose). Cantara relaciona los versículos, aunque se numeren de forma distinta.
- **Un idioma por dispositivo:** ¿Ambos idiomas en el proyector, pero solo uno en los teléfonos? Añada una [vista](handbook/network#views) para la red con la dirección `/english` y asígnele una configuración de diapositivas con solo ese idioma.

## Preparar en equipo y mostrar en una segunda sala {#team}

*El equipo de música elige las canciones, las diapositivas de la predicación llegan el sábado por la noche y en la sala contigua los padres con niños pequeños deben poder seguir el culto.*

1. El equipo de música reúne las canciones y guarda el programa [en el servidor](handbook/server-use), por ejemplo como «3.er domingo de Adviento».
2. El predicador lo abre en casa, añade sus diapositivas y la lectura y sustituye la versión guardada.
3. El domingo, el técnico abre el programa y comparte la presentación a través del servidor. Ya está [vinculada con el programa](handbook/server-use#order).
4. En la sala contigua, alguien abre el mismo programa y hace clic en *Unirse*. No hay que enviar ningún enlace.

Con los permisos decide que todos los miembros puedan ver, que el equipo de música abra la vista del equipo y que solo los técnicos controlen.
