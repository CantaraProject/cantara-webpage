---
title: "Exemplos práticos"
linkTitle: "Exemplos práticos"
description: "Grupo em casa, culto com anúncios em repetição, equipa de música, igreja bilingue e preparação em equipa."
weight: 55
part: 2
---

Este capítulo mostra, com situações típicas, como as funções do Cantara se combinam. Cada exemplo vale por si. Altere o que na sua igreja for diferente.

| Situação | O que precisa |
|---|---|
| [Cantar espontaneamente num grupo em casa](#homegroup) | um portátil e um televisor ou os telemóveis dos participantes |
| [Um culto completo](#service) | um computador e um projetor |
| [Os músicos tocam pela vista da equipa](#musicians) | também Wi-Fi e tablets |
| [Culto em dois idiomas](#bilingual) | cânticos em vários idiomas |
| [Preparar em equipa, mostrar numa segunda sala](#team) | um servidor Cantara |

## Cantar espontaneamente num grupo em casa {#homegroup}

*Oito pessoas estão na sala de estar. Ninguém preparou cânticos e cada um pode pedir um. Um deles toca guitarra.*

**Antes, uma única vez:** Acrescente uma [coleção de cânticos](handbook/repositories). Fica guardada no portátil e está disponível também sem internet. Escolha um design calmo, para um televisor pequeno por exemplo *Letra grande*.

**No encontro:**

1. Ligue o televisor, acrescente o primeiro cântico e inicie a apresentação.
2. Quando alguém pedir um cântico, clique em *Editar seleção* na consola. Entretanto, o cântico atual fica no televisor.
3. Escreva algumas palavras do título ou da letra, ou o número do hinário. <kbd>Enter</kbd> inclui o resultado no alinhamento.
4. Clique em *Atualizar apresentação* e volte à consola. Um clique no novo cântico mostra-o.

{{< shot name="plain-search" alt="Pesquisa de um cântico pedido" >}}{{< /shot >}}

**Para a guitarra**, ative *Texto com acordes* na consola. Os acordes aparecem então no portátil; no televisor, só o texto. Se um cântico for demasiado agudo, altere a sua *Tonalidade* no alinhamento, em *Específico*. Os acordes mudam também.

**Sem televisor** também é possível: ative *Para ver* e dê o endereço. Todos os que estiverem na mesma rede Wi-Fi leem então nos seus telemóveis. Está descrito em [Outros dispositivos na rede](handbook/network).

## Um culto completo {#service}

*Antes do início passam anúncios e a divulgação do campo de verão. No culto alternam cânticos, leitura, liturgia falada e pregação. No fim voltam os anúncios.*

{{< shot name="service" alt="Alinhamento de um culto, com o avanço automático dos anúncios assinalado" >}}
1. O alinhamento contém tudo na ordem certa, com os anúncios no início e no fim.
2. Os anúncios avançam sozinhos e recomeçam uma e outra vez.
{{< /shot >}}

| Parte | Elemento | Definição |
|---|---|---|
| Antes do culto | ficheiro de apresentação com anúncios e divulgação | avança sozinho, repete-se |
| Saudação, orações, credo | texto Markdown | |
| Cânticos | cânticos | estrofes e tonalidade conforme necessário |
| Leitura bíblica | passagem bíblica | título «Leitura», números dos versículos |
| Pregação | ficheiro de apresentação: PDF, PowerPoint ou LibreOffice | design *Preto sem margens* |
| Depois do culto | os mesmos anúncios outra vez | avança sozinho, repete-se |

### Os anúncios em repetição contínua {#loop}

1. Crie os anúncios no PowerPoint ou no LibreOffice, um diapositivo por anúncio. Um PDF também serve.
2. Acrescente o ficheiro como primeiro elemento do alinhamento.
3. Na secção *Específico*, ative *Avançar automaticamente*. Escreva por exemplo 10 em *Segundos por diapositivo* e escolha *Recomeçar o capítulo atual* em *Depois do último diapositivo*.
4. Clique no ficheiro da biblioteca uma segunda vez. Fica então também no fim do alinhamento. Defina lá o mesmo, porque cada elemento tem as suas próprias definições.

Inicie a apresentação meia hora antes. A repetição continua até clicar no elemento seguinte, à esquerda na consola. Depois da bênção, clique da mesma forma nos anúncios do fim.

### Textos litúrgicos com Markdown {#liturgy}

Para as partes faladas não precisa de uma apresentação. Escreva-as [como texto Markdown](handbook/running-order#markdown). Três hífenes começam um novo diapositivo; dois espaços no fim da linha, uma nova linha:

```markdown
## Credo

Creio em Deus,  
Pai todo-poderoso,  
criador do céu e da terra.

---

E em Jesus Cristo,  
seu único Filho, nosso Senhor…
```

Guarde os textos de todas as semanas como ficheiros `.md` na sua pasta de cânticos. Basta então um clique.

### Leitura e pregação {#sermon}

A leitura é acrescentada como [passagem bíblica](handbook/bible). Os diapositivos da pregação são arrastados como ficheiro para a janela. Percorra-os uma vez antes, porque [nem todos os efeitos](handbook/running-order#powerpoint) são reproduzidos. Para que cânticos, leitura e pregação tenham cada um o seu aspeto, defina o [design por tipo de conteúdo](handbook/designs).

{{< shot name="service-console" alt="Consola do apresentador com todas as partes do culto" >}}
1. À esquerda estão todas as partes do culto. É assim que salta da repetição para a parte seguinte.
{{< /shot >}}

Guarde o alinhamento pronto como [`.cantara.zip`](handbook/import-export#export). No domingo seguinte, volte a abri-lo e troque só os cânticos, a leitura e a pregação.

## Os músicos tocam pela vista da equipa {#musicians}

*O projetor mostra a letra. O pianista precisa da partitura, o guitarrista dos acordes, os cantores querem ver texto ou melodia. Todos trouxeram um tablet ou um telemóvel.*

1. No computador, abra *Mostrar e controlar noutros dispositivos* e ative *Para tocar e cantar em conjunto (vista da equipa)*. Defina uma palavra-passe se também houver convidados na rede Wi-Fi.
2. Os músicos abrem no navegador o endereço indicado, por exemplo `http://192.168.1.20:8420/teamview`, e guardam-no como marcador.
3. Cada um escolhe a sua vista e o tamanho. O dispositivo memoriza ambos.

| Tarefa | Vista adequada |
|---|---|
| Piano, órgão, instrumentos melódicos | *Partitura*, *Como cantado* |
| Guitarra, baixo | *Texto com acordes*, colunas estreitas |
| Canto | *Texto* ou *Partitura*, *Compacto* |
| Técnica, direção | *Visão geral* |

{{< shot name="plain-chords" alt="Vista da equipa com acordes sobre o texto" >}}{{< /shot >}}

**No culto**, *Seguir a apresentação* fica ativado. A vista passa então sozinha para o cântico seguinte e contorna a vermelho a estrofe atual. Quem quiser ver já o cântico seguinte, basta avançar. Isso termina a sincronização nesse dispositivo e no projetor nada muda. O interruptor leva de volta ao ponto atual.

**As estrofes e a tonalidade** são tiradas do alinhamento. Se lá omitir a estrofe 3 ou baixar um cântico um tom, todos os músicos o veem.

**Para o ensaio**, inicie a apresentação como no domingo. No próprio computador, *Abrir a vista da equipa* mostra o alinhamento mesmo sem uma apresentação a decorrer.

> [!TIP]
> Desative nos tablets o bloqueio automático do ecrã e traga cabos de carregamento. Quem também deva passar os diapositivos recebe o endereço da consola em vez do da vista da equipa.

## Culto em dois idiomas {#bilingual}

*Uma parte da igreja fala português, outra inglês.*

- **Cânticos:** Crie definições de diapositivos que mostrem [os dois idiomas um abaixo do outro](handbook/song-slides#bilingual).
- **Leitura:** Assinale duas traduções na [passagem bíblica](handbook/bible#choose). O Cantara faz corresponder os versículos, mesmo quando a numeração é diferente.
- **Um idioma por dispositivo:** Os dois idiomas no projetor, mas só um nos telemóveis? Acrescente uma [vista](handbook/network#views) para a rede com o endereço `/english` e atribua-lhe definições de diapositivos só com esse idioma.

## Preparar em equipa, mostrar numa segunda sala {#team}

*A equipa de música escolhe os cânticos, os diapositivos da pregação chegam no sábado à noite e, na sala ao lado, os pais com crianças pequenas devem poder acompanhar.*

1. A equipa de música reúne os cânticos e guarda o alinhamento [no servidor](handbook/server-use), por exemplo como «3.º domingo do Advento».
2. O pregador abre-o em casa, acrescenta os seus diapositivos e a leitura e substitui a versão guardada.
3. No domingo, o técnico abre o alinhamento e partilha a apresentação através do servidor. Ela já está [associada ao alinhamento](handbook/server-use#order).
4. Na sala ao lado, alguém abre o mesmo alinhamento e clica em *Participar*. Não é preciso enviar nenhuma ligação.

Com as permissões define que todos os membros podem ver, que a equipa de música abre a vista da equipa e que só os técnicos controlam.
