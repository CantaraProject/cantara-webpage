---
title: "Otros dispositivos de la red"
linkTitle: "Otros dispositivos"
description: "Mostrar y controlar presentaciones en la red local, usar la vista del equipo y monitores de escenario."
weight: 100
part: 4
---

La aplicación instalada puede transmitir una presentación a teléfonos, tabletas y ordenadores de la misma red wifi o por cable. Esos dispositivos solo necesitan un navegador.

## Activar la transmisión {#watching}

En la ventana de selección, abra en *General* la sección *Mostrar y controlar en otros dispositivos*. La imagen procede del vídeo de demostración y muestra la interfaz en inglés.

{{< shot name="share" class="narrow" alt="Sección para compartir con interruptores para la red local y el servidor" >}}
1. *Para ver* comparte las diapositivas.
2. Los demás dispositivos abren esta dirección en el navegador. Un clic la copia.
3. *Para controlar (consola)* comparte la consola del presentador.
4. *Servidor de Cantara* comparte la presentación por internet, véase [Usar un servidor de Cantara](handbook/server-use#share).
{{< /shot >}}

Cada finalidad tiene su propia dirección. En el ejemplo, `192.168.1.20` es el ordenador en el que funciona Cantara:

| Finalidad | Dirección |
|---|---|
| Ver | `http://192.168.1.20:8420` |
| Controlar | `http://192.168.1.20:8420/console` |
| Tocar y cantar | `http://192.168.1.20:8420/teamview` |

Puede activar los interruptores ya antes de la presentación. Los dispositivos esperan entonces a que empiece.

## Contraseñas

Para ver, para controlar y para la vista del equipo hay contraseñas separadas, que se ponen al activar cada opción o en *Configuración → Red*. Allí también puede cambiar el puerto si hace falta.

> [!WARNING]
> Sin contraseña, cualquiera que esté en la misma red puede abrir la página compartida, también la consola. Ponga siempre una contraseña para el control si también los invitados usan la wifi. La transmisión en sí no está cifrada.

## Controlar desde el teléfono

La dirección con `/console` abre la misma consola que en el ordenador. Así, por ejemplo, la persona que toca el piano puede pasar las diapositivas desde una tableta. Varias personas pueden controlar a la vez.

## La vista del equipo {#teamview}

La vista del equipo está pensada para quienes tocan y cantan. No controla la presentación.

{{< shot name="team" alt="Vista del equipo con tres controles marcados" >}}
1. Con las flechas se recorren los elementos.
2. *Seguir la presentación* sigue lo que ocurre en la sala y resalta en rojo la estrofa actual. Si pasa de elemento a mano, se desactiva.
3. Cada persona ajusta el tamaño para sí. El dispositivo lo recuerda.
{{< /shot >}}

Entre ambos elige lo que quiere ver: *Partitura*, *Texto*, *Texto con acordes*, *Diapositivas* o *Vista general*.

### Partitura compacta o escrita de principio a fin {#notation-layout}

La partitura tiene dos presentaciones:

{{< shot name="team-notes" alt="Vista del equipo con la partitura escrita como se canta y la estrofa actual enmarcada en rojo" >}}
1. *Compacto* muestra cada melodía una sola vez, con todas las estrofas debajo, como en un himnario. La canción ocupa poco espacio y apenas hay que desplazarse.
2. *Como se canta* escribe todas las estrofas y estribillos uno tras otro, con todas las repeticiones. Bajo las notas está solo la letra que toca en ese momento.
{{< /shot >}}

*Compacto* conviene si conoce la canción y quiere tener una visión de conjunto. *Como se canta* es más cómodo con muchas estrofas o un orden poco habitual, porque solo se lee de arriba abajo. En ambas, al seguir la presentación se resalta lo que se está cantando. En pantallas estrechas, las dos están reunidas en un campo de selección, por ejemplo como *Partitura · Compacto*.

### Texto con acordes y columnas {#chords}

{{< shot name="team-chords" alt="Vista del equipo con acordes sobre el texto en dos columnas" >}}
1. *Texto con acordes* coloca los acordes sobre las sílabas. Se ofrece para canciones que contienen acordes y melodía.
2. El control *Ancho de las columnas* estrecha la partitura y el texto. Si hay espacio suficiente, quedan varias columnas juntas y hay que desplazarse menos.
{{< /shot >}}

El botón con la flecha doble abre el control; en pantallas muy anchas está siempre visible. El dispositivo recuerda el tamaño y el ancho de cada vista por separado.

En el ordenador con Cantara, abra esta vista con *Abrir la vista del equipo*. Mientras no haya una presentación en marcha, muestra el programa actual, por lo que también sirve para ensayar.

## Abrir una presentación de otro ordenador {#remote}

Un ordenador con Cantara instalado también puede seguir o controlar la presentación. Dibuja él mismo las diapositivas y por eso transmite pocos datos.

1. Introduzca la dirección de la presentación en el campo de búsqueda, por ejemplo `192.168.1.20:8420` o el enlace de un [servidor de Cantara](handbook/server-use#share).
2. Cantara indica lo que se comparte en esa dirección: la presentación, la consola del presentador y la vista del equipo.
3. Haga clic en lo que desee. Se abre en una ventana propia, incluso junto a una presentación suya.

Si hace falta una contraseña, Cantara la pide. Si se corta la conexión, la última diapositiva permanece y Cantara vuelve a conectarse por sí mismo. En el teléfono y en la versión para navegador se abre en su lugar la página web de la presentación. En la red local, ambos ordenadores necesitan una versión actual.

## Vistas: lo adecuado para cada pantalla {#views}

Una **vista** une un lugar con un aspecto. *Editar vistas…* abre esta lista:

{{< shot name="views" alt="Cuadro Vistas con Proyección y Transmisión" >}}{{< /shot >}}

Hay dos vistas preparadas: *Proyección* para el proyector y *Transmisión* para la red. La vista principal fija la numeración de las diapositivas y no se puede quitar. Para cada una elige la pantalla o la dirección de red, el diseño y la configuración de diapositivas de canciones.

### Ejemplo: un monitor de escenario

1. Cree un [diseño con vista de monitor](handbook/designs#monitor), por ejemplo una vista del orador con la hora.
2. Haga clic en *Añadir vista* y llámela «Escenario».
3. Si el monitor está conectado al ordenador, elija *Una pantalla*. Si tiene su propio navegador, elija *La red* y escriba una dirección como `/stage`.
4. Asígnele el nuevo diseño.

La dirección será entonces, por ejemplo, `http://192.168.1.20:8420/stage`.

### Ejemplo: estrofas enteras en el teléfono

El proyector muestra dos líneas, pero en los teléfonos caben más. Dé a la transmisión una configuración propia con cuatro líneas. Cantara redondea a un múltiplo de las líneas proyectadas para que ambas vayan a la par.

## Integrar las diapositivas en una emisión en directo

Programas como OBS pueden usar una página web como fuente. Indique allí la dirección para ver. Con una vista propia, la emisión recibe un diseño distinto del que muestra el proyector.
