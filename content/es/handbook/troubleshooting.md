---
title: "Cuando algo no funciona"
linkTitle: "Solución de problemas"
description: "Respuestas a dificultades frecuentes, ubicación de la configuración y registro."
weight: 150
part: 5
---

## Canciones y archivos

### Una canción no aparece en la lista

- Compruebe la [extensión del archivo](handbook/repositories#filetypes). Los archivos `.txt` no se reconocen.
- Haga clic en *Actualizar repositorios*, en *Configuración → Repositorios*.
- Si el archivo está a más de seis subcarpetas de profundidad, Cantara no lo encuentra.
- En Android, Cantara necesita permiso para [acceder a todos los archivos](handbook/installation#android).

### «Nuevo elemento» no aparece o no se puede usar

Cantara necesita un lugar donde escribir. Añada como repositorio una carpeta de su ordenador. En la versión pública para el navegador no se pueden crear elementos.

### Un vídeo se queda en negro

Suele deberse al formato. Convierta el vídeo a MP4 con H.264. Si en Linux eso no ayuda, probablemente faltan complementos de GStreamer en su distribución. La AppImage los incluye.

### No hay ninguna traducción de la Biblia

Cantara no incluye ninguna Biblia. [Añada una traducción](handbook/bible#add) en *Configuración → Biblia*.

### No se ofrece «Texto con acordes»

Los acordes se colocan sobre las sílabas según la melodía. Si a la canción le faltan los acordes o las notas, esta vista no existe. Ambas cosas se pueden añadir en el formato [`.song.yml`](handbook/song-format).

## Pantallas

### Las diapositivas aparecen en la pantalla equivocada

Configure el sistema operativo para «ampliar» la pantalla en lugar de «duplicarla». Después asigne las ventanas en la [configuración de pantallas](handbook/presenting#screens).

### El proyector se conectó más tarde

Haga clic en *Actualizar* en la configuración de pantallas. Si la presentación ya está en marcha, *Aplicar ahora* mueve la ventana.

## Red

### Un dispositivo no puede abrir la dirección

- Ambos dispositivos deben estar en la misma red. Una wifi para invitados suele estar separada del resto.
- La dirección empieza por `http://`, no por `https://`.
- El cortafuegos del ordenador debe permitir el puerto, normalmente el 8420.
- Algunos rúteres wifi impiden que los dispositivos se comuniquen entre sí. La opción suele llamarse «aislamiento de clientes».

### La consola pide una contraseña que usted no ha puesto

Sin contraseña, la consola solo se abre en la dirección exacta que muestra Cantara. Ponga una contraseña si quiere usar otra dirección.

### No se pueden guardar cambios en el servidor

Quizá solo tenga permiso para leer la biblioteca. Pregunte a quien administra el servidor. Si su sesión ha caducado, vuelva a iniciarla en la configuración.

## Configuración

### Dónde se guarda la configuración {#settings-folder}

| Sistema | Carpeta |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux con Flatpak | `~/.var/app/app.cantara.Cantara/config/cantara` |

El archivo se llama `settings.json`. Cierre Cantara antes de copiarlo. Las canciones no están allí, sino en sus repositorios.

### Cantara avisa de que no puede leer la configuración

Cantara usa entonces el estado del último inicio sin errores o, si no lo hay, los valores predeterminados. El archivo dañado se conserva, y su nombre aparece en el mensaje. Sus canciones no se ven afectadas.

## El registro

Si un error persiste, guarde el registro con *Guardar el registro…* en *Configuración → Acerca del programa* e [informe del problema](help).
