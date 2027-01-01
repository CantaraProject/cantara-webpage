---
title: "Mostrar e ler passagens bíblicas"
linkTitle: "Passagens bíblicas"
description: "Acrescentar traduções, incluir passagens bíblicas no alinhamento, comparar traduções e ler a Bíblia."
weight: 45
part: 2
---

Uma passagem bíblica é um elemento próprio do alinhamento. O Cantara distribui sozinho o texto por diapositivos e pode mostrá-lo em várias traduções ao mesmo tempo.

## Acrescentar uma tradução {#add}

O Cantara não traz nenhuma Bíblia. Configura pelo menos uma tradução, uma única vez, em *Definições → Bíblia*.

{{< shot name="bible-settings" alt="Definições, secção Bíblia, com as traduções instaladas e o catálogo" >}}
1. *Adicionar de um arquivo (USFM, OSIS ou JSON)* lê um ficheiro que já tenha.
2. Esta lista contém mais de 30 traduções do eBible.org que podem ser distribuídas, entre elas a Bíblia Livre.
3. *Baixar* obtém a tradução selecionada.
{{< /shot >}}

No programa instalado, a tradução fica logo disponível. No navegador é só transferido o ficheiro. Acrescente-o depois com o primeiro botão.

Se tiver uma pasta própria ou uma biblioteca num [servidor Cantara](handbook/server-use), pode guardar a tradução também lá com *Adicionar novas traduções a*. As traduções que estejam nos seus [repositórios](handbook/repositories#filetypes) são encontradas pelo Cantara sem mais nada.

> [!WARNING]
> As traduções mais recentes estão quase sempre protegidas por direitos de autor. Esclareça com a editora se pode guardar o texto e mostrá-lo no culto.

## Incluir uma passagem bíblica no alinhamento {#choose}

{{< shot name="bible" alt="Janela de seleção com a Bíblia aberta" >}}
1. O símbolo do livro, à esquerda, abre a Bíblia.
2. Escreva a passagem, por exemplo `João 15:1-8`, e prima <kbd>Enter</kbd>. Ou escolha livro, capítulo e versículos nas listas por baixo.
3. Assinale as traduções. Se forem várias, um número indica a ordem.
4. Mais abaixo define a disposição e as indicações. *Adicionar passagem* inclui então a passagem no alinhamento.
{{< /shot >}}

Estas indicações são possíveis:

- **Disposição:** *Lado a lado* é adequado para comparar, *Uma abaixo da outra* deixa mais espaço para linhas compridas.
- **Origem:** *Mostrar a referência* e *Mostrar o nome da tradução* ativam-se em separado, tal como os números dos versículos.
- *Máximo de versículos por slide*: se deixar o campo vazio, o Cantara adapta a quantidade ao espaço.
- **Título:** fica num diapositivo próprio antes do texto, por exemplo «Leitura».
- **Cabeçalho:** fica acima do texto em cada diapositivo.

Tudo, exceto a própria passagem, pode ser alterado mais tarde na secção *Específico*. Para outra passagem, remova o elemento e acrescente um novo.

## Como o texto é distribuído {#slides}

{{< shot name="plain-bible" alt="Diapositivo com uma passagem bíblica em duas traduções lado a lado" >}}{{< /shot >}}

O Cantara calcula quanto cabe num diapositivo a partir do tamanho da letra e das margens do [design](handbook/designs). Procura mudar no fim de um parágrafo ou de uma frase, e todas as traduções mudam no mesmo versículo. Se quiser menos texto por diapositivo, escolha uma letra maior ou limite o número de versículos.

Nem todas as Bíblias contam os versículos da mesma maneira. Muitas edições alemãs contam também o título de um salmo, as inglesas não. Mesmo assim, o Cantara põe o mesmo texto lado a lado e indica para cada tradução a sua própria numeração, por exemplo *Psalm 51,3* ao lado de *Psalm 51:1*.

## Ler a Bíblia e comparar traduções {#read}

{{< shot name="bible-read" alt="Vista detalhada com um capítulo da Bíblia em duas traduções" >}}
1. Na vista detalhada, escolha uma tradução e depois livro e capítulo. No fim do texto passa ao capítulo seguinte.
2. *Comparar* põe outras traduções ao lado.
{{< /shot >}}

O tamanho da letra é ajustável. A leitura não altera nada na apresentação a decorrer.

## Bom saber

- O alinhamento guardado contém o texto da passagem. Também aparece num computador sem essa tradução.
- A pesquisa de texto da janela de seleção não pesquisa na Bíblia.
- O Cantara não mostra notas, referências cruzadas nem os livros deuterocanónicos.
