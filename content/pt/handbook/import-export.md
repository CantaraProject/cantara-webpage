---
title: "Importar e exportar"
description: "Guardar alinhamentos, exportar para PowerPoint e PDF, imprimir cânticos e acrescentar ficheiros."
weight: 90
part: 3
---

Os dois botões estão em baixo na janela de seleção.

{{< shot name="import-export" alt="Barra inferior com os botões de importar e exportar" >}}
1. *Importar...* abre alinhamentos, designs e ficheiros soltos.
2. *Exportar...* guarda o alinhamento atual no formato de que precisar.
{{< /shot >}}

## Guardar e exportar um alinhamento {#export}

{{< shot name="export" alt="Caixa de diálogo de exportação com as categorias assinaladas" >}}
1. Escolha à esquerda o tipo de exportação.
2. *Guardar como ficheiro...* escreve o ficheiro.
{{< /shot >}}

| Categoria | Resultado | Adequado para |
|---|---|---|
| Seleção do Cantara | `.cantara.zip` com todos os ficheiros, designs e definições | guardar, fazer cópias, partilhar |
| Texto com marcação | letras como texto simples, Markdown, formato do Telegram ou modelo próprio | folhas do culto e mensagens |
| Partitura | partituras como ficheiros LilyPond ou ABC, um por cântico | programas de edição musical |
| PowerPoint | `.pptx` com o design escolhido | apresentar sem o Cantara |
| PDF | uma página por diapositivo, só na aplicação instalada | imprimir e enviar |

**Seleção do Cantara** é o formato certo se prepara no sábado e apresenta no domingo. O ficheiro contém tudo o que é preciso e abre-se em qualquer computador com o Cantara 3. Para o Cantara 2, a mesma caixa de diálogo oferece os formatos `.songtex` e `.json`, que só aceitam cânticos.

Ao exportar para **PowerPoint**, os diapositivos de ficheiros `.pptx` existentes conservam-se com as suas animações. Se tiverem outro formato de página ou vierem de um ficheiro `.odp`, são inseridos como imagens.

Os acordes sobre o texto não aparecem na exportação para PowerPoint nem no PDF dos diapositivos, que contêm só o texto. As passagens bíblicas são guardadas com o texto completo. Por isso também podem ser mostradas num computador sem a tradução.

### Modelos de texto próprios

Com *Modelo próprio (Handlebars)* decide por si a forma do texto:

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## Imprimir um cântico {#songsheet}

Abra o cântico na [vista detalhada](handbook/songs) e clique em *Exportar*.

{{< shot name="detail-export" alt="Caixa de diálogo para exportar um só cântico" >}}{{< /shot >}}

*PDF com notas* e *PDF sem notas* criam páginas prontas a imprimir. Pode escolher o tamanho da página, a orientação e o tamanho das notas. É usada a tonalidade em que está a ver o cântico. Se o LilyPond estiver instalado no seu computador, o Cantara oferece ainda *PDF pelo LilyPond*. *Ficheiro de origem* entrega o ficheiro sem alterações.

## Importar {#import}

*Importar...* e arrastar um ficheiro para a janela levam ao mesmo resultado. O Cantara reconhece por si o que ele contém.

### Abrir um alinhamento

Antes de o abrir, o Cantara mostra o que há no ficheiro: quantos elementos já tem, quantos são novos e quais faltam. Então decide:

- **Adicionar os elementos em falta aos meus repositórios** guarda os cânticos e ficheiros novos de forma permanente numa pasta à sua escolha. Com *Só para esta sessão*, a sua coleção não é alterada.
- **Adicionar também os designs de apresentação e as definições dos diapositivos de cânticos** junta-os à sua própria lista. Mesmo sem este passo, o alinhamento tem o aspeto que o autor lhe deu.

Os ficheiros existentes não são substituídos.

### Acrescentar ficheiros soltos

Com cânticos, imagens e outros ficheiros, o Cantara pergunta se devem ser acrescentados a uma coleção. Se responder que não, pertencem apenas ao alinhamento atual.

Na vista detalhada também serve *Novo elemento*. Em *Ficheiros existentes* pode escolher vários ficheiros de uma vez. O Cantara copia-os, e os originais ficam onde estão.

### A partir de outros programas

- **CCLI SongSelect:** Transfira o ficheiro de texto, mude a extensão para `.ccli` e ponha-o na sua pasta de cânticos.
- **SongBeamer:** O Cantara lê diretamente os ficheiros `.sng`. Copie-os para a sua pasta de cânticos.
- **Letras da internet:** Cole-as como se descreve em [Criar um cântico novo](handbook/songs#new).
