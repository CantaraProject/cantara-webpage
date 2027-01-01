---
title: "Usar um servidor Cantara"
linkTitle: "Usar um servidor"
description: "Utilizar bibliotecas, alinhamentos e designs comuns, e partilhar apresentações pela internet."
weight: 110
part: 4
---

Um servidor Cantara é o lugar comum para os cânticos, os designs e os alinhamentos de uma igreja. Este capítulo é para quem usa um servidor já existente. O [capítulo seguinte](handbook/server-host) descreve como se instala.

Precisa de um servidor? Para uma pessoa com um computador basta uma pasta. Um servidor vale a pena quando várias pessoas trabalham na mesma coleção, quando os alinhamentos são preparados em conjunto ou quando alguém deve acompanhar a apresentação fora do edifício.

## Iniciar sessão no navegador

Abra o endereço do servidor. Se recebeu um convite, crie a sua conta através da ligação que lhe enviaram. Depois de iniciar sessão, pode usar o Cantara no navegador com as bibliotecas que foram partilhadas consigo.

Se esqueceu a palavra-passe, peça na página de início de sessão uma ligação para uma nova. Se o servidor não enviar correio eletrónico, a pessoa que o gere cria-lhe essa ligação.

## Ligar a aplicação instalada {#login}

1. Abra *Definições → Rede* e aí *Servidor Cantara*.
2. Clique em *Iniciar sessão* e escreva o endereço, por exemplo `songs.example.org`.
3. O seu navegador abre a página de início de sessão. Identifique-se aí e volte ao Cantara.
4. Escolha as bibliotecas que quer usar.

Num dispositivo sem navegador adequado, escolha *Iniciar sessão com um código*. O Cantara mostra então um código, que se introduz noutro dispositivo.

Uma biblioteca do servidor comporta-se como qualquer outro [repositório](handbook/repositories). É guardada no seu dispositivo e continua disponível se a internet falhar. Com bibliotecas grandes pode desativar *Manter imagens, PDF e vídeos disponíveis offline* para poupar espaço.

> [!TIP]
> Se tiver desativado esta opção, prepare o alinhamento enquanto tiver internet. O Cantara transfere os ficheiros assim que são acrescentados ao alinhamento.

## Editar cânticos em conjunto

Se tiver autorização para escrever numa biblioteca, edita os seus cânticos como [os próprios](handbook/songs). Cada vez que guarda, cria-se uma nova versão no servidor. Sem ligação, o Cantara conserva a alteração e envia-a mais tarde.

- **Versões** mostra as versões anteriores. *Restaurar* volta a tornar uma delas a atual para todos.
- Os **conflitos** surgem quando outra pessoa alterou entretanto o mesmo cântico. Pode conservar a sua versão, ficar com a do servidor ou comparar ambas linha a linha.
- **Enviar** leva um cântico da sua pasta para uma biblioteca do servidor.

## Preparar alinhamentos em conjunto

Assim que inicia sessão, aparece na janela de seleção o botão *Servidor*. Aí guarda o alinhamento atual com um nome como «Terceiro domingo do Advento» e abre os de outras pessoas. A lista pode ser pesquisada por nome, data e pessoa. *Substituir por este* substitui um alinhamento guardado pelo atual.

Se ao abri-lo o Cantara avisar que faltam elementos, provavelmente a biblioteca de onde vêm não está ligada no seu dispositivo.

## Os designs da igreja

Em *Designs e definições dos diapositivos de cânticos*, dentro das definições do servidor, *Adotar* traz o que a sua igreja preparou. Aí também pode disponibilizar os seus. A imagem de fundo e os tipos de letra vão incluídos.

## Partilhar uma apresentação pelo servidor {#share}

Ao contrário da [rede local](handbook/network), aqui quem assiste pode estar em qualquer lugar.

1. Na janela de seleção, abra *Mostrar e controlar noutros dispositivos*.
2. Em *Servidor Cantara*, ligue o interruptor *Para ver e controlar*.
3. Partilhe a ligação. Há uma para ver e outra para controlar.

Quem tem a ligação para ver acompanha a apresentação sem conta e pode também abrir a vista da equipa. Para controlar é preciso iniciar sessão, a menos que ative *Controlar sem iniciar sessão*. Quando a apresentação termina, a ligação deixa de ser válida.

### Associar a apresentação ao seu alinhamento {#order}

Se o alinhamento estiver guardado no servidor, a apresentação partilhada pode ser-lhe atribuída. Os membros da sua igreja deixam então de precisar de uma ligação.

{{< shot name="server-share" alt="Partilha através do servidor com alinhamento e permissões" >}}
1. *Pertence ao alinhamento* indica o alinhamento. Se o abriu a partir do servidor ou o guardou lá, já está selecionado.
2. Em *Permissões dos membros* define quem pode fazer o quê. Os valores iniciais vêm da sua igreja.
{{< /shot >}}

| Permissão | Permite |
|---|---|
| *Sem acesso* | nada, mas o alinhamento mostra que está a ser apresentado |
| *Ver* | acompanhar a apresentação |
| *Ver e vista da equipa* | também partitura, textos e diapositivos na vista da equipa |
| *Controlar* | também a consola do apresentador |

A permissão vale para todos os membros, para um grupo ou para pessoas individuais. Se várias se aplicarem, conta a mais ampla. Quem partilha a apresentação pode sempre controlá-la, tal como os administradores.

### Participar numa apresentação a decorrer {#join}

{{< shot name="server-join" alt="Lista dos alinhamentos no servidor, um deles está a ser apresentado" >}}
1. Em *Servidor* vê, para cada alinhamento, se está a ser apresentado e por quem.
2. Com *Participar*, *Controlar* ou *Vista da equipa* abre o que foi partilhado consigo.
{{< /shot >}}

Os mesmos botões aparecem por cima do alinhamento assim que o abrir. Se a apresentação só começar mais tarde, aparecem sozinhos ao fim de pouco tempo.

## Terminar sessão

*Terminar sessão* retira dos seus repositórios as bibliotecas desse servidor e apaga do dispositivo os ficheiros guardados. No servidor tudo se conserva. Espere até que as alterações pendentes tenham sido transmitidas.
