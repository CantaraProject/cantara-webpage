---
title: "Configurar repositórios de cânticos"
linkTitle: "Repositórios de cânticos"
description: "Acrescentar pastas, coleções públicas, GitHub e ficheiros ZIP como repositórios."
weight: 30
part: 1
---

O Cantara lê cânticos e outros ficheiros a partir de **repositórios**. Um repositório pode ser uma pasta do seu computador ou uma coleção na internet. Pode usar quantos quiser ao mesmo tempo. Na janela de seleção, todo o conteúdo aparece numa lista comum.

Os repositórios gerem-se em *Definições → Repositórios*.

{{< shot name="sources" alt="Definições, secção dos repositórios, com quatro botões assinalados" >}}
1. *Adicionar repositório remoto* acrescenta um ficheiro ZIP através do seu endereço na internet.
2. *Adicionar repositórios públicos* mostra coleções prontas de cânticos do domínio público.
3. *Adicionar repositório GitHub* acrescenta uma coleção do GitHub.
4. *Atualizar repositórios* volta a ler todos os repositórios e transfere de novo as coleções remotas.
{{< /shot >}}

A aplicação instalada tem aqui ainda o botão *Adicionar pasta*.

## Uma pasta do seu computador

O mais simples é uma pasta normal. Clique em *Adicionar pasta* e escolha-a. O Cantara encontra todos os ficheiros legíveis que lá estão, também em subpastas até seis níveis.

O Cantara só consegue escrever numa pasta deste tipo ou numa biblioteca de um [servidor Cantara](handbook/server-use). Se quiser criar cânticos próprios, precisa portanto de pelo menos um destes repositórios.

> [!TIP]
> Se a pasta estiver num armazenamento na nuvem como o Nextcloud, todos os computadores da sua igreja têm os mesmos cânticos.

## Coleções públicas

Atualmente há duas coleções: cânticos espirituais em alemão, na maioria dos hinários Evangelisches Gesangbuch e Glaubenslieder, e hinos em inglês. A lista é mantida à parte da aplicação e pode crescer sem que tenha de atualizar o Cantara.

Os cânticos que contêm devem ser do domínio público. Por isso respondem as pessoas que mantêm cada coleção. Verifique os direitos antes de divulgar um cântico.

## GitHub e ficheiros ZIP

Para um repositório do GitHub, escreva `owner/name` (proprietário e nome) ou o endereço completo. Se for privado, o Cantara pede ainda um token de acesso pessoal. Se for público, deixe esse campo vazio.

Para um ficheiro ZIP basta o seu endereço.

Ambos os tipos são guardados no seu dispositivo e por isso funcionam também sem internet. Os ficheiros não podem ser alterados. Para editar um cântico, copie-o para uma pasta própria, como se descreve em [Editar cânticos](handbook/songs#move).

## Ficheiros que o Cantara reconhece {#filetypes}

| Conteúdo | Extensões |
|---|---|
| Cânticos | `.song`, `.song.yml`, `.song.yaml`, `.ccli` (CCLI SongSelect), `.sng` (SongBeamer) |
| Imagens | `.png`, `.jpg`, `.jpeg` |
| Vídeos | `.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov` |
| Ficheiros de apresentação | `.pdf`, `.pptx`, `.ppsx`, `.pptm`, `.ppsm`, `.potx`, `.odp`, `.otp` |
| Markdown | `.md` |
| [Traduções da Bíblia](handbook/bible) | `.bible.json`, `.osis`, `.osis.xml`, `.usfm`, `.sfm`, `_usfm.zip`, `.usfm.zip` |

Os ficheiros do CCLI SongSelect costumam ser transferidos com a extensão `.txt`. Mude-a para `.ccli`, para que o Cantara os encontre.

## Os símbolos da lista

Junto a cada entrada vê onde está guardada: neste dispositivo, na nuvem ou em ambos. Uma clave de sol assinala os cânticos com partitura. Se o mesmo cântico estiver em vários repositórios, o Cantara mostra-o uma só vez, sempre que possível.
