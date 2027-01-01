---
title: "Passar do Cantara 2 para o Cantara 3"
description: "O que o Cantara 3 aproveita e o que mudou em relação à versão anterior."
weight: 130
part: 5
---

## O que acontece automaticamente

Se, ao iniciar pela primeira vez, o Cantara 3 encontrar definições do Cantara 2, segue-as e salta o assistente. São aproveitados:

- a sua pasta de cânticos,
- as cores, o tipo de letra, o alinhamento do texto, as margens e a imagem de fundo, como design «Cantara 2»,
- o diapositivo de título, a antevisão, a linha de metadados e as quebras de linha, como definições de diapositivos de cânticos «Cantara 2».

Uma janela mostra o que foi encontrado. O texto sublinhado e o rasurado já não existem no Cantara 3.

> [!NOTE]
> As definições só são aproveitadas no primeiro arranque. No Linux, uma versão Flatpak só encontra as definições de outra versão Flatpak. Nos outros casos, acrescente a pasta de cânticos à mão em [Repositórios](handbook/repositories).

## Os seus ficheiros

O Cantara 3 continua a ler os ficheiros `.song` e não os altera por si. As duas versões podem usar a mesma pasta. Mas não converta cânticos para `.song.yml` enquanto ainda precisar do Cantara 2, porque o original é apagado nesse momento.

Os alinhamentos guardados no Cantara 2 com as extensões `.songtex` e `.json` abrem-se com o botão *Importar...* da janela de seleção.

## O que tem outro nome ou funciona de outra maneira

| Cantara 2 | Cantara 3 |
|---|---|
| uma pasta de cânticos | tantos [repositórios](handbook/repositories) quantos quiser |
| um estilo de apresentação | vários [designs](handbook/designs) e [definições de diapositivos](handbook/song-slides) |
| `{author}` na linha de metadados (conforme a versão) | `{{author}}` |
| `{%author%}Author: {author}{%end%}` (conforme a versão) | `{{#if author}}Author: {{author}}{{/if}}` |
| segunda janela para o controlo | [consola do apresentador](handbook/presenting#console), também a partir do telemóvel |
| só cânticos | também passagens bíblicas, imagens, PDF, PowerPoint, vídeos e Markdown |
