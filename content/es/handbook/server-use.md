---
title: "Usar un servidor de Cantara"
linkTitle: "Usar un servidor"
description: "Utilizar bibliotecas, programas y diseños comunes, y compartir presentaciones por internet."
weight: 110
part: 4
---

Un servidor de Cantara es el lugar común para las canciones, los diseños y los programas de una iglesia. Este capítulo es para quienes usan un servidor ya existente. El [capítulo siguiente](handbook/server-host) describe cómo se instala.

¿Necesita un servidor? Para una persona con un ordenador basta una carpeta. Un servidor merece la pena cuando varias personas trabajan en la misma colección, cuando los programas se preparan en común o cuando alguien debe seguir la presentación desde fuera del edificio.

## Iniciar sesión en el navegador

Abra la dirección del servidor. Si ha recibido una invitación, cree su cuenta con el enlace que le enviaron. Una vez iniciada la sesión, puede usar Cantara en el navegador con las bibliotecas que se han compartido con usted.

Si ha olvidado la contraseña, solicite en la página de inicio de sesión un enlace para una nueva. Si el servidor no envía correos, la persona que lo administra le crea ese enlace.

## Conectar la aplicación instalada {#login}

1. Abra *Configuración → Red* y allí *Servidor de Cantara*.
2. Haga clic en *Iniciar sesión* y escriba la dirección, por ejemplo `songs.example.org`.
3. Su navegador abre la página de inicio de sesión. Identifíquese allí y vuelva a Cantara.
4. Elija las bibliotecas que quiere usar.

En un dispositivo sin un navegador adecuado, elija *Iniciar sesión con un código*. Cantara muestra entonces un código que se introduce en otro dispositivo.

Una biblioteca del servidor se comporta como cualquier otro [repositorio](handbook/repositories). Se guarda en su dispositivo y sigue disponible si falla internet. Con bibliotecas grandes puede desactivar *Mantener imágenes, PDF y vídeos disponibles sin conexión* para ahorrar espacio.

> [!TIP]
> Si ha desactivado esta opción, prepare el programa mientras tenga internet. Cantara descarga los archivos en cuanto se incorporan al programa.

## Editar canciones en común

Si tiene permiso para escribir en una biblioteca, edita sus canciones como [las propias](handbook/songs). Cada vez que guarda, se crea una nueva versión en el servidor. Sin conexión, Cantara conserva el cambio y lo envía más tarde.

- **Versiones** muestra las versiones anteriores. *Restaurar* convierte una de ellas de nuevo en la actual para todos.
- Los **conflictos** surgen cuando otra persona ha modificado entretanto la misma canción. Puede conservar su versión, tomar la del servidor o comparar ambas línea por línea.
- **Subir** lleva una canción de su carpeta a una biblioteca del servidor.

## Preparar programas en común

En cuanto inicia sesión, aparece en la ventana de selección el botón *Servidor*. Allí guarda el programa actual con un nombre como «Tercer domingo de Adviento» y abre los de otras personas. La lista se puede buscar por nombre, fecha y persona. *Sustituir por este* sobrescribe un programa guardado con el actual.

Si al abrirlo Cantara avisa de que faltan elementos, probablemente la biblioteca de la que proceden no está conectada en su dispositivo.

## Los diseños de la iglesia

En *Diseños y configuración de diapositivas de canciones*, dentro de la configuración del servidor, *Adoptar* trae lo que su iglesia ha preparado. Allí también puede ofrecer los suyos. La imagen de fondo y las fuentes van incluidas.

## Compartir una presentación por el servidor {#share}

A diferencia de la [red local](handbook/network), aquí quienes miran pueden estar en cualquier lugar.

1. En la ventana de selección, abra *Mostrar y controlar en otros dispositivos*.
2. En *Servidor de Cantara*, active el interruptor *Para ver y controlar*.
3. Comparta el enlace. Hay uno para ver y otro para controlar.

Quien tiene el enlace para ver sigue la presentación sin cuenta y también puede abrir la vista del equipo. Para controlar hay que iniciar sesión, a menos que active *Controlar sin iniciar sesión*. Cuando termina la presentación, el enlace deja de ser válido.

### Vincular la presentación con su programa {#order}

Si el programa está guardado en el servidor, la presentación compartida se le puede asignar. Entonces los miembros de su iglesia ya no necesitan ningún enlace.

{{< shot name="server-share" alt="Compartir a través del servidor con programa y permisos" >}}
1. *Pertenece al programa* indica el programa. Si lo abrió desde el servidor o lo guardó allí, ya está seleccionado.
2. En *Permisos de los miembros* decide quién puede hacer qué. Los valores iniciales provienen de su iglesia.
{{< /shot >}}

| Permiso | Permite |
|---|---|
| *Sin acceso* | nada, pero el programa muestra que se está presentando |
| *Ver* | seguir la presentación |
| *Ver y vista del equipo* | además, partitura, textos y diapositivas en la vista del equipo |
| *Controlar* | además, la consola del presentador |

El permiso vale para todos los miembros, para un grupo o para personas concretas. Si se aplican varios, cuenta el más amplio. Quien comparte la presentación siempre puede controlarla, igual que los administradores.

### Unirse a una presentación en curso {#join}

{{< shot name="server-join" alt="Lista de programas en el servidor, uno de ellos se está presentando" >}}
1. En *Servidor* ve, para cada programa, si se está presentando y quién lo hace.
2. Con *Unirse*, *Controlar* o *Vista del equipo* abre lo que se ha compartido con usted.
{{< /shot >}}

Los mismos botones aparecen encima del programa en cuanto lo abre. Si la presentación empieza más tarde, aparecen solos al poco tiempo.

## Cerrar la sesión

*Cerrar sesión* quita de sus repositorios las bibliotecas de ese servidor y borra del dispositivo los archivos guardados. En el servidor se conserva todo. Espere a que se hayan transmitido los cambios pendientes.
