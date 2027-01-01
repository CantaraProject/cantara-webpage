---
title: "Instalación"
description: "Instalar Cantara en Windows, macOS, Linux y Android, o usarlo en el navegador."
weight: 20
part: 1
---

Todos los paquetes están en la [página de versiones](https://github.com/CantaraProject/Cantara/releases). La lista de [Descargar](download) indica qué archivo corresponde a su sistema.

## Windows

Cantara funciona en Windows 10 y 11.

1. Descargue el archivo que termina en `windows-x64-setup.exe`.
2. Ábralo y siga las indicaciones del instalador.
3. Inicie Cantara desde el menú Inicio.

Cantara dibuja su interfaz con el componente WebView2 de Microsoft, que ya está presente en la mayoría de los ordenadores. Si falta, el instalador lo descarga y necesita internet para ello. Para un ordenador sin conexión, elija el archivo más grande, con `with-webview2` en el nombre, que lo contiene todo.

## macOS

Necesita macOS 11 o posterior. El archivo con `arm64` es para los Mac con procesador Apple; el que lleva `x86_64`, para los Mac con Intel.

1. Abra el archivo `.dmg` y arrastre Cantara a la carpeta *Aplicaciones*.
2. Si macOS se niega a abrir el programa la primera vez, haga clic en él con el botón derecho y elija *Abrir*.

Si eso no ayuda, esta orden en el Terminal elimina el bloqueo:

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

Los paquetes están hechos para ordenadores con procesador x86-64.

### Debian y Ubuntu

El paquete `.deb` sirve para Debian 12 o posterior y Ubuntu 22.04 o posterior. En la carpeta del archivo descargado, ejecute:

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

La AppImage funciona en la mayoría de las demás distribuciones, siempre que tengan glibc 2.35 o posterior. Haga ejecutable el archivo e inícielo:

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

Con ello se descarga también de Flathub el entorno de GNOME necesario.

## Android

Cantara funciona en teléfonos y tabletas con Android 7 o posterior.

1. Abra el archivo `.apk` en el dispositivo. Android le pregunta si permite aplicaciones de esta fuente.
2. Al iniciarse, Cantara pide acceso a sus archivos. Pulse *Permitir acceso* y active en los ajustes de Android el permiso para gestionar todos los archivos. Sin él, Cantara ve sus carpetas, pero no las canciones que contienen.

En Android, las diapositivas llegan al proyector por la red: el ordenador conectado al proyector abre una dirección que Cantara le indica. Se explica en [Otros dispositivos de la red](handbook/network#watching).

Si una versión nueva no se puede instalar sobre la anterior, tendrá que desinstalar primero la antigua. Antes de hacerlo, exporte los diseños y programas que quiera conservar.

## En el navegador {#browser}

La [versión para navegador](https://cantaraproject.github.io/Cantara/) no requiere instalación e incluye canciones de dominio público. La presentación se abre en una pestaña nueva. Si no aparece, probablemente el navegador haya bloqueado una ventana emergente.

En comparación con la aplicación instalada, tiene estas limitaciones:

- No puede leer carpetas de su ordenador ni guardar nada en ellas. Los archivos exportados van a sus descargas.
- No permite mostrar ni controlar presentaciones en la red local.
- No puede exportar un programa como PDF.
- Añadir repositorios de GitHub puede fallar, porque los navegadores no siempre permiten la descarga desde GitHub.
- Una traducción de la Biblia de eBible.org primero se descarga y después [se añade a mano](handbook/bible#add).

La versión para el navegador que ofrece un [servidor de Cantara](handbook/server-use) puede hacer más: trabaja con las bibliotecas de ese servidor y guarda allí los cambios.

## Idioma de la interfaz {#language}

Cantara usa el idioma de su sistema. Para elegir otro, abra *Configuración → Interfaz de usuario*. El cambio se aplica de inmediato y no afecta a sus canciones.

En el mismo lugar, *Vista predeterminada* determina si Cantara empieza con la ventana de selección o con la vista detallada. Quien usa Cantara sobre todo para consultar canciones se ahorra así un clic.

## Compilarlo usted mismo

Para compilar Cantara a partir del código fuente necesita una versión actual de Rust:

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

El [README del código fuente](https://github.com/CantaraProject/Cantara#installation) indica los demás requisitos.
