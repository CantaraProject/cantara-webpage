---
title: "Instalação"
description: "Instalar o Cantara em Windows, macOS, Linux e Android, ou usá-lo no navegador."
weight: 20
part: 1
---

Todos os pacotes estão na [página de versões](https://github.com/CantaraProject/Cantara/releases). A lista em [Transferir](download) indica o ficheiro certo para o seu sistema.

## Windows

O Cantara funciona no Windows 10 e 11.

1. Transfira o ficheiro que termina em `windows-x64-setup.exe`.
2. Abra-o e siga as indicações do instalador.
3. Inicie o Cantara a partir do menu Iniciar.

O Cantara desenha a sua interface com o componente WebView2 da Microsoft, que já existe na maioria dos computadores. Se faltar, o instalador transfere-o e para isso precisa de internet. Para um computador sem ligação, escolha o ficheiro maior, com `with-webview2` no nome, que contém tudo.

## macOS

Precisa do macOS 11 ou posterior. O ficheiro com `arm64` destina-se aos Mac com processador Apple; o que tem `x86_64`, aos Mac com Intel.

1. Abra o ficheiro `.dmg` e arraste o Cantara para a pasta *Aplicações*.
2. Se o macOS se recusar a abrir o programa da primeira vez, clique nele com o botão direito e escolha *Abrir*.

Se isso não ajudar, este comando no Terminal remove o bloqueio:

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

Os pacotes destinam-se a computadores com processador x86-64.

### Debian e Ubuntu

O pacote `.deb` serve para o Debian 12 ou posterior e o Ubuntu 22.04 ou posterior. Na pasta do ficheiro transferido, execute:

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

A AppImage funciona na maioria das outras distribuições, desde que tenham a glibc 2.35 ou posterior. Torne o ficheiro executável e inicie-o:

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

Com isto é também transferido do Flathub o ambiente GNOME necessário.

## Android

O Cantara funciona em telemóveis e tablets com Android 7 ou posterior.

1. Abra o ficheiro `.apk` no dispositivo. O Android pergunta-lhe se permite aplicações desta origem.
2. Ao iniciar, o Cantara pede acesso aos seus ficheiros. Toque em *Permitir acesso* e ative nas definições do Android a autorização para gerir todos os ficheiros. Sem ela, o Cantara vê as suas pastas, mas não os cânticos que lá estão.

No Android, os diapositivos chegam ao projetor pela rede: o computador ligado ao projetor abre um endereço que o Cantara lhe indica. A explicação está em [Outros dispositivos na rede](handbook/network#watching).

Se uma versão nova não se puder instalar sobre a anterior, terá de desinstalar primeiro a antiga. Antes disso, exporte os designs e alinhamentos que quiser conservar.

## No navegador {#browser}

A [versão para navegador](https://cantaraproject.github.io/Cantara/) dispensa instalação e traz cânticos do domínio público. A apresentação abre-se num novo separador. Se não aparecer, o navegador bloqueou provavelmente uma janela pop-up.

Em comparação com a aplicação instalada, tem estas limitações:

- Não consegue ler pastas do seu computador nem guardar nada nelas. Os ficheiros exportados vão para as suas transferências.
- Não permite mostrar nem controlar apresentações na rede local.
- Não consegue exportar um alinhamento como PDF.
- Acrescentar repositórios do GitHub pode falhar, porque os navegadores nem sempre permitem a transferência a partir do GitHub.
- Uma tradução da Bíblia do eBible.org é primeiro transferida e depois [acrescentada à mão](handbook/bible#add).

A versão para o navegador oferecida por um [servidor Cantara](handbook/server-use) consegue fazer mais: trabalha com as bibliotecas desse servidor e guarda lá as alterações.

## Idioma da interface {#language}

O Cantara usa o idioma do seu sistema. Para escolher outro, abra *Definições → Interface do utilizador*. A alteração tem efeito imediato e não afeta os seus cânticos.

No mesmo lugar, *Vista predefinida* determina se o Cantara começa com a janela de seleção ou com a vista detalhada. Quem usa o Cantara sobretudo para consultar cânticos poupa assim um clique.

## Compilar por si próprio

Para compilar o Cantara a partir do código-fonte precisa de uma versão atual do Rust:

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

O [README do código-fonte](https://github.com/CantaraProject/Cantara#installation) indica os outros requisitos.
