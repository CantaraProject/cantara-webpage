---
title: "Ver, criar e editar cânticos"
linkTitle: "Editar cânticos"
description: "A vista detalhada, novos cânticos a partir de texto colado, partituras, transposição e números de hinário."
weight: 60
part: 3
---

Os cânticos veem-se e editam-se na vista detalhada. Abre-se com o botão *Vista detalhada...*, em baixo na janela de seleção. *Seleção* leva de volta.

{{< shot name="detail" alt="Vista detalhada com partitura e três botões assinalados" >}}
1. *Editar* abre o editor.
2. *Adicionar à seleção* acrescenta o cântico ao alinhamento.
3. *Exportar* cria uma folha com o cântico ou outro ficheiro, ver [Importar e exportar](handbook/import-export#songsheet).
{{< /shot >}}

Em cima alterna entre *Texto*, *Texto com acordes* e *Partitura*, conforme o que o cântico contém. O tamanho de cada vista pode ser ajustado.

### Texto com acordes {#chords}

{{< shot name="chords" alt="Cântico na vista detalhada com os acordes sobre as sílabas" >}}
1. *Texto com acordes* mostra os acordes exatamente sobre as sílabas em que são tocados.
{{< /shot >}}

O Cantara calcula estes lugares a partir das notas. Por isso, um cântico precisa de acordes e de melodia. Ao transpor, os acordes mudam também. A mesma vista existe na [consola do apresentador](handbook/presenting#chords), na [vista da equipa](handbook/network#teamview) e nos [diapositivos](handbook/song-slides).

## Criar um cântico novo {#new}

Para isso precisa de uma pasta própria como repositório ou de uma biblioteca num servidor.

1. Na vista detalhada, clique em *Novo elemento* e escolha *Cântico*.
2. Escreva o título e escolha onde o cântico é guardado.
3. Cole a letra, se já a tiver.
4. Em *O que foi encontrado*, verifique como o Cantara entendeu o texto e clique em *Criar*.

O Cantara interpreta o texto colado segundo estas regras:

- Uma linha em branco separa as partes.
- Se uma parte começar com um número como `2.` ou com `Verse 2`, é essa estrofe.
- Se começar com `Refrain`, `Chorus` ou `Bridge`, é classificada como tal. O Cantara só reconhece estas palavras em inglês e alemão.
- Linhas como `Author: …` ou `Copyright: …` antes da primeira estrofe tornam-se dados do cântico.

```text
Amazing Grace
Author: John Newton

1. Amazing grace, how sweet the sound
that saved a wretch like me!

2. 'Twas grace that taught my heart to fear,
and grace my fears relieved;
```

Nada se perde. Se algo tiver sido mal classificado, altere-o depois no editor.

> [!WARNING]
> Muitos cânticos recentes estão protegidos por direitos de autor. Nesse caso, as igrejas precisam de uma licença, por exemplo da CCLI, para os projetar ou copiar.

## Editar um cântico

No editor acrescenta estrofes, refrão, ponte e outras partes, move-as ou retira-as, e junta letras noutros idiomas. Em *Ordens* define como as partes se sucedem ao cantar. Além da ordem predefinida pode haver alternativas com nome próprio, por exemplo uma versão curta.

Os cânticos no formato `.song.yml` podem ser editados por completo. Para formatos mais antigos, o Cantara oferece *Converter para song.yml*. O original só é apagado depois de a conversão ter corrido bem. Se algo se fosse perder, o cântico fica como estava.

Se sair de um cântico sem guardar, o Cantara pergunta-lhe o que fazer.

## Dados do cântico {#tags}

O autor, o compositor, os direitos e dados semelhantes chamam-se no Cantara **etiquetas**. Por baixo das que já existem, escreva à esquerda o nome e à direita o valor, por exemplo `composer` e `Johann Crüger`. Estes dados podem aparecer nos diapositivos, ver [Diapositivos de cânticos](handbook/song-slides#meta).

### Números em hinários

Uma etiqueta que começa por `reference.` regista o número num hinário:

| Etiqueta | Hinário | Pesquisa |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch (hinário protestante alemão) | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

A lista dos hinários conhecidos é [mantida em público](https://github.com/CantaraProject/song-repository-directory) e aceita novos, também em português.

### Uniformizar nomes diferentes {#tag-mapping}

Numa coleção o autor chama-se `author` e na seguinte `writer`. Em *Definições → Correspondência de etiquetas* pode fazer com que um nome seja lido como o outro. A regra só preenche lacunas, por isso nunca substitui um dado existente. Os ficheiros não mudam.

## Transpor {#transpose}

Na vista da partitura, os botões junto a *Tonalidade* deslocam o cântico meio-tom de cada vez. À partida, isto vale apenas para essa vista. Se assinalar *Mostrar sempre assim*, o Cantara memoriza a tonalidade desse cântico. O ficheiro não é alterado.

Para um único culto, é melhor escolher a tonalidade no [alinhamento](handbook/running-order#single). Todos os cânticos transpostos de forma permanente estão listados nas definições, em *Notas*, e aí podem ser repostos.

## Jianpu, a notação numérica chinesa {#jianpu}

Em *Definições → Notas* ativa-se o jianpu (简谱). Substitui a pauta na vista detalhada, na consola, na vista da equipa e nas folhas impressas. Os diapositivos têm o seu próprio interruptor nas [definições de diapositivos de cânticos](handbook/song-slides). Assim, o projetor pode mostrar a pauta e um tablet os números.

## Mover, copiar, juntar {#move}

Na secção *Repositório* move ou copia um elemento para outro repositório em que se possa escrever, ou envia-o para um servidor. Os ficheiros existentes não são substituídos.

Se houver duas versões diferentes de um cântico, *Comparar* ou *Unir* mostra-as lado a lado. Em cada diferença escolhe a versão da esquerda, a da direita ou ambas.
