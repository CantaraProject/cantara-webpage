---
title: "Preparar o alinhamento"
linkTitle: "O alinhamento"
description: "Procurar cânticos, acrescentar imagens, vídeos, PDF e PowerPoint, e ajustar cada elemento por si."
weight: 40
part: 2
---

A janela de seleção tem três áreas: à esquerda a biblioteca, ao centro o alinhamento e à direita as opções da apresentação. Num ecrã estreito, estão lado a lado e passa-se de uma para outra deslizando o dedo.

## Pesquisar {#search}

Não é preciso clicar antes no campo de pesquisa. Basta começar a escrever.

{{< shot name="search" alt="Pesquisa por «sweet the sound» com os resultados" >}}
1. A pesquisa abrange títulos, letras, ficheiros PDF e textos Markdown. Pequenos erros de escrita no título não fazem mal.
2. Aqui, um verso leva ao cântico procurado. Também se encontram os números de hinário, se estiverem [anotados no cântico](handbook/songs#tags).
{{< /shot >}}

Com <kbd>↓</kbd> e <kbd>↑</kbd> percorre os resultados, e com <kbd>Enter</kbd> acrescenta o que está assinalado. <kbd>Alt</kbd> com um algarismo escolhe o resultado desse número, e <kbd>Esc</kbd> limpa o campo.

No mesmo campo pode também introduzir o endereço de uma apresentação que decorre noutro computador. O Cantara propõe então participar nela, ver [Outros dispositivos na rede](handbook/network#remote).

## Os tipos de conteúdo

Os símbolos na margem esquerda alternam entre cânticos, imagens, vídeos, ficheiros de apresentação, textos Markdown e a Bíblia. Quase tudo se acrescenta da mesma maneira, com um clique. Só na Bíblia escolhe primeiro a passagem, ver [Passagens bíblicas](handbook/bible).

Os ficheiros que não estão em nenhum repositório arrastam-se do gestor de ficheiros para a janela. Nesse caso pertencem apenas ao alinhamento atual e desaparecem ao fechar o Cantara. Para os conservar, use [*Importar...*](handbook/import-export#import).

Com o botão direito do rato sobre um elemento, pode abri-lo na vista detalhada ou ver informações do ficheiro.

## Ajustar toda a apresentação

{{< shot name="general" alt="Área geral com a escolha do design, as vistas e a vista da equipa assinaladas" >}}
1. Em *Geral* escolhe o [design](handbook/designs) e as [definições de diapositivos](handbook/song-slides) para todos os elementos.
2. *Editar vistas…* determina o que se mostra em que ecrãs e endereços. A explicação está no capítulo [Outros dispositivos na rede](handbook/network#views).
3. *Abrir a vista da equipa* mostra a partitura e a letra de todos os elementos, também para ensaiar antes da apresentação.
{{< /shot >}}

## Ajustar um só elemento {#single}

Clique num elemento do alinhamento. A área *Específico* mostra então o que pode ajustar só para ele.

{{< shot name="song-options" alt="Área específica com as estrofes de um cântico" >}}
1. Tudo o que está em *Específico* vale apenas para o elemento assinalado e nesse lugar do alinhamento.
2. Em *Ordem* estão as partes do cântico tal como são cantadas. Arraste uma parte para outro lugar, duplique-a ou retire-a.
{{< /shot >}}

As partes retiradas aparecem por baixo, em *Fora da ordem*, e podem ser recuperadas a partir daí. Se um cântico tiver várias ordens guardadas, escolha uma por cima da lista.

Para os cânticos há ainda:

- **Idiomas:** que idiomas de um cântico multilingue aparecem e por que ordem.
- **Texto e notas:** só texto, *Texto com acordes*, partitura ou partitura com acordes. É oferecido o que o cântico contém. Sem partitura, aparece o texto.
- **Tonalidade:** mais aguda ou mais grave, por meios-tons.

Para todos os elementos pode ajustar:

- **Design da apresentação:** A opção *Predefinição* usa o que foi escolhido em *Geral*.
- **Transição entre diapositivos:** desvanecer, deslizar, ampliar ou metamorfose, em que um diapositivo se transforma no seguinte.
- **Avançar automaticamente:** Indique os segundos por diapositivo e se, depois do último, se segue o próximo elemento ou recomeça o atual. Com uma imagem por anúncio obtém um ciclo contínuo para antes do culto.

Há um exemplo pormenorizado de uma repetição contínua em [Um culto completo](handbook/scenarios#service).

## Ficheiros de apresentação: PDF, PowerPoint e LibreOffice {#powerpoint}

Os ficheiros PDF e as apresentações estão juntos na lista *Arquivos de apresentação*. Para o alinhamento não importa em que formato chega uma pregação: clica-se nela, aparece diapositivo a diapositivo e configura-se da mesma maneira.

### PDF

Cada página torna-se um diapositivo. Se quiser mostrar só uma parte, indique-a em *Específico*, no campo *Páginas*, por exemplo `1-4`, `1,3-5` ou `1-3+6`. Se o campo ficar vazio, é mostrado o documento inteiro.

### PowerPoint e LibreOffice

O próprio Cantara mostra as apresentações nos formatos `.pptx` e `.odp`. Não é preciso ter o PowerPoint nem o LibreOffice instalados. As animações são reproduzidas: *Seguinte* executa primeiro o efeito seguinte e só muda de diapositivo quando já não há nenhum.

Algumas coisas não são reproduzidas:

- Vídeos e som dentro de um diapositivo. Em vez deles aparece uma imagem fixa.
- Efeitos que começam com um clique num determinado objeto, e mudanças de cor.
- Diapositivos que avançam sozinhos depois de um tempo definido.
- O antigo formato `.ppt`. Guarde antes esses ficheiros como `.pptx`.

> [!TIP]
> Antes do culto, percorra no Cantara do princípio ao fim qualquer apresentação que lhe tenham entregado. O design incluído «Preto sem margens» mostra-a até à margem do ecrã.

## Imagens e vídeos

Nos vídeos, escolha em *Específico* se começam sozinhos e se se repetem. A consola do apresentador tem botões para reproduzir, pausar, avançar, recuar e ajustar o volume.

MP4 e WebM são os formatos seguros. Os ficheiros com as extensões `.mkv`, `.avi` ou `.wmv` não são apresentados.

## Textos curtos com Markdown {#markdown}

Para um anúncio ou um versículo não precisa de nenhum ficheiro. Abra à esquerda os textos Markdown, escreva no campo *Adicionar texto Markdown* e clique em *Adicionar à seleção*. Uma linha com três hífenes começa um novo diapositivo:

```markdown
# Bem-vindos

O culto começa às **10h00**.

---

## Depois do culto

- Café no átrio
- Ensaio do coro às 12h00
```

Orações, o credo e outros textos litúrgicos também ficam bem aqui. Para textos bíblicos há [elementos próprios](handbook/bible), que conhecem os números dos versículos e a tradução.
