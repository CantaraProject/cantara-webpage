---
title: "Diapositivos de cânticos: como a letra se divide"
linkTitle: "Diapositivos de cânticos"
description: "Linhas por diapositivo, vários idiomas, partitura, diapositivo de título e dados do cântico."
weight: 80
part: 3
---

As **definições de diapositivos de cânticos** determinam como um cântico se transforma em diapositivos. Estão em *Definições → Definições dos diapositivos de cânticos*. Com *Duplicar* pode criar várias, por exemplo «Quatro linhas» e «Português e inglês», e escolher a adequada na janela de seleção.

## Os interruptores mais importantes

{{< shot name="slide-settings" alt="Definições de diapositivos de cânticos com três interruptores assinalados" >}}
1. *Mostrar diapositivo de título* começa cada cântico com um diapositivo só com o título.
2. *Mostrar antevisão das linhas seguintes* mostra em tamanho pequeno as primeiras linhas do diapositivo seguinte, para que a congregação saiba como continua.
3. *Diapositivo vazio no fim* deixa ficar o fundo até começar o elemento seguinte.
{{< /shot >}}

**Máximo de linhas por diapositivo** divide as estrofes longas. Se o campo ficar vazio, cada estrofe aparece completa num diapositivo. Em salas grandes, quatro linhas dão bom resultado.

## Idiomas e partitura

Em *Disposição* escolhe uma de três possibilidades:

- **Um idioma:** Se não indicar mais nada, o Cantara usa o idioma predefinido do cântico. Um código como `en` ou `zh` define outro (`pt` para o português).
- **Vários idiomas:** Os textos aparecem uns por baixo dos outros, todos os que existirem ou só os que indicar.
- **Partitura e idiomas:** Compõe linha a linha o que aparece. A partitura inclui a letra do primeiro idioma, e os outros seguem por baixo.

Se a um cântico faltar o idioma pretendido, o Cantara mostra o predefinido. O interruptor do jianpu substitui nos diapositivos a pauta por números.

Com o interruptor *Texto com acordes*, os diapositivos mostram os acordes sobre as sílabas. Normalmente isto não se destina ao projetor, mas a um ecrã da banda: crie para isso definições de diapositivos próprias e atribua-as à [vista](handbook/network#views) certa.

### Exemplo: português e inglês juntos {#bilingual}

1. Selecione umas definições, clique em *Duplicar* e chame à cópia «Português e inglês».
2. Em *Disposição*, escolha *Vários idiomas* e indique `pt` e `en` por esta ordem.
3. Ponha *Máximo de linhas por diapositivo* em 2. Cada diapositivo terá assim duas linhas em cada idioma.
4. Na janela de seleção, escolha estas definições em *Geral*.

O cântico tem de conter a letra nos dois idiomas. [Editar cânticos](handbook/songs) e [Os formatos de cântico](handbook/song-format) explicam como acrescentar o segundo.

## Dados do cântico: autor, direitos e mais {#meta}

O *Modelo das metainformações* determina que dados do cântico aparecem. O nome de uma [etiqueta](handbook/songs#tags) vai entre chavetas duplas:

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

Num cântico de autor conhecido, o resultado é «Amazing Grace (John Newton)»; caso contrário, apenas «Amazing Grace». Com `{{#if …}}` evitam-se os parênteses vazios. Um modelo pode ter várias linhas:

```handlebars
{{#if author}}Letra: {{author}}{{/if}}
{{#if composer}}Música: {{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}N.º do cântico CCLI {{ccli_song_number}}{{/if}}
```

A pré-visualização ao lado mostra o resultado com um exemplo. Por baixo escolhe se os dados aparecem em todos os diapositivos, no do título, no primeiro ou no último.

> [!TIP]
> Nos cânticos com licença da CCLI é geralmente obrigatório indicar o título, os autores, os direitos e o seu número de licença. Como esse número não muda, escreva-o diretamente como texto no modelo.

## Partilhar as definições

*Exportar...* guarda um ficheiro com a extensão `.cantara-slides.json`. Também se abre com *Importar...* na janela de seleção.
