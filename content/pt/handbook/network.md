---
title: "Outros dispositivos na rede"
linkTitle: "Outros dispositivos"
description: "Mostrar e controlar apresentações na rede local, usar a vista da equipa e monitores de palco."
weight: 10
part: 4
---

A aplicação instalada consegue transmitir uma apresentação para telemóveis, tablets e computadores na mesma rede, sem fios ou por cabo. Esses dispositivos só precisam de um navegador.

## Ativar a transmissão {#watching}

Na janela de seleção, abra em *Geral* a secção *Mostrar e controlar noutros dispositivos*. A imagem vem do vídeo de demonstração e mostra a interface em inglês.

{{< shot name="share" class="narrow" alt="Secção de partilha com interruptores para a rede local e o servidor" >}}
1. *Para ver* partilha os diapositivos.
2. Os outros dispositivos abrem este endereço no navegador. Um clique copia-o.
3. *Para controlar (consola)* partilha a consola do apresentador.
4. *Servidor Cantara* partilha a apresentação pela internet, ver [Usar um servidor Cantara](handbook/server-use#share).
{{< /shot >}}

Cada finalidade tem o seu endereço. No exemplo, `192.168.1.20` é o computador em que o Cantara está a funcionar:

| Finalidade | Endereço |
|---|---|
| Ver | `http://192.168.1.20:8420` |
| Controlar | `http://192.168.1.20:8420/console` |
| Tocar e cantar | `http://192.168.1.20:8420/teamview` |

Pode ligar os interruptores já antes da apresentação. Os dispositivos esperam então que ela comece.

## Palavras-passe

Para ver, para controlar e para a vista da equipa há palavras-passe separadas, que se definem ao ativar cada opção ou em *Definições → Rede*. Aí também pode mudar a porta, se for preciso.

> [!WARNING]
> Sem palavra-passe, qualquer pessoa na mesma rede pode abrir a página partilhada, incluindo a consola. Defina sempre uma palavra-passe para o controlo se os convidados também usarem a rede sem fios. A própria transmissão não é encriptada.

## Controlar a partir do telemóvel

O endereço com `/console` abre a mesma consola que no computador. Assim, por exemplo, quem toca piano pode passar os diapositivos a partir de um tablet. Várias pessoas podem controlar ao mesmo tempo.

## A vista da equipa {#teamview}

A vista da equipa é para quem toca e canta. Não controla a apresentação.

{{< shot name="team" alt="Vista da equipa com três comandos assinalados" >}}
1. Com as setas percorrem-se os elementos.
2. *Seguir a apresentação* acompanha o que se passa na sala e realça a vermelho a estrofe atual. Se passar de elemento à mão, desliga-se.
3. Cada pessoa ajusta o tamanho para si. O dispositivo memoriza-o.
{{< /shot >}}

Entre ambos escolhe o que quer ver: *Partitura*, *Texto*, *Diapositivos* ou *Visão geral*.

### Partitura compacta ou escrita do princípio ao fim {#notation-layout}

A partitura tem duas apresentações:

{{< shot name="team-notes" alt="Vista da equipa com a partitura escrita como se canta e a estrofe atual contornada a vermelho" >}}
1. *Compacto* mostra cada melodia uma só vez, com todas as estrofes por baixo, como num hinário. O cântico ocupa pouco espaço e quase não é preciso deslocar a página.
2. *Como cantado* escreve todas as estrofes e refrões uns a seguir aos outros, com todas as repetições. Sob as notas está apenas a letra que nesse momento se canta.
{{< /shot >}}

*Compacto* é indicado se conhece o cântico e quer ter uma visão de conjunto. *Como cantado* é mais fácil com muitas estrofes ou uma ordem invulgar, porque só se lê de cima para baixo. Em ambas, ao seguir a apresentação é realçado o que se está a cantar. Em ecrãs estreitos, as duas estão reunidas num campo de seleção, por exemplo como *Partitura · Compacto*.

No computador com o Cantara, abra esta vista com *Abrir a vista da equipa*. Enquanto não houver uma apresentação em curso, mostra o alinhamento atual, por isso também serve para ensaiar.

## Vistas: o conteúdo certo para cada ecrã {#views}

Uma **vista** liga um lugar a um aspeto. *Editar vistas…* abre esta lista:

{{< shot name="views" alt="Caixa de diálogo das vistas com a projeção e a transmissão" >}}{{< /shot >}}

Há duas vistas preparadas: *Projeção* para o projetor e *Transmissão* para a rede. A vista principal define a numeração dos diapositivos e não pode ser retirada. Para cada uma escolhe o ecrã ou o endereço de rede, o design e as definições de diapositivos de cânticos.

### Exemplo: um monitor de palco

1. Crie um [design com vista de monitor](handbook/designs#monitor), por exemplo uma vista do orador com as horas.
2. Clique em *Adicionar vista* e chame-lhe «Palco».
3. Se o monitor estiver ligado ao computador, escolha *Um ecrã*. Se tiver o seu próprio navegador, escolha *A rede* e escreva um endereço como `/stage`.
4. Atribua-lhe o novo design.

O endereço será então, por exemplo, `http://192.168.1.20:8420/stage`.

### Exemplo: estrofes inteiras no telemóvel

O projetor mostra duas linhas, mas nos telemóveis cabem mais. Dê à transmissão definições próprias com quatro linhas. O Cantara arredonda para um múltiplo das linhas projetadas, para que as duas avancem a par.

## Integrar os diapositivos numa emissão em direto

Programas como o OBS podem usar uma página web como fonte. Indique aí o endereço para ver. Com uma vista própria, a emissão recebe um design diferente do que o projetor mostra.
