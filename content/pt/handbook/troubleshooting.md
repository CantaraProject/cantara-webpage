---
title: "Quando algo não funciona"
linkTitle: "Resolução de problemas"
description: "Respostas a dificuldades frequentes, localização das definições e registo."
weight: 150
part: 5
---

## Cânticos e ficheiros

### Um cântico não aparece na lista

- Verifique a [extensão do ficheiro](handbook/repositories#filetypes). Os ficheiros `.txt` não são reconhecidos.
- Clique em *Atualizar repositórios*, em *Definições → Repositórios*.
- Se o ficheiro estiver a mais de seis subpastas de profundidade, o Cantara não o encontra.
- No Android, o Cantara precisa de autorização para [aceder a todos os ficheiros](handbook/installation#android).

### «Novo elemento» não aparece ou não se pode usar

O Cantara precisa de um lugar onde possa escrever. Acrescente uma pasta do seu computador como repositório. Na versão pública para o navegador não se podem criar elementos.

### Um vídeo fica preto

Geralmente, a causa é o formato. Converta o vídeo para MP4 com H.264. Se no Linux isso não ajudar, provavelmente faltam suplementos do GStreamer na sua distribuição. A AppImage inclui-os.

### Não há nenhuma tradução da Bíblia

O Cantara não traz nenhuma Bíblia. [Acrescente uma tradução](handbook/bible#add) em *Definições → Bíblia*.

### «Texto com acordes» não é oferecido

Os acordes são colocados sobre as sílabas de acordo com a melodia. Se faltarem ao cântico os acordes ou as notas, esta vista não existe. Ambos podem ser acrescentados no formato [`.song.yml`](handbook/song-format).

## Ecrãs

### Os diapositivos aparecem no ecrã errado

Configure o sistema operativo para «expandir» o ecrã em vez de o «duplicar». Depois atribua as janelas nas [definições de ecrã](handbook/presenting#screens).

### O projetor só foi ligado mais tarde

Clique em *Atualizar* nas definições de ecrã. Se a apresentação já estiver em curso, *Aplicar agora* move a janela.

## Rede

### Um dispositivo não consegue abrir o endereço

- Ambos os dispositivos têm de estar na mesma rede. Uma rede sem fios para convidados está muitas vezes separada das restantes.
- O endereço começa por `http://`, não por `https://`.
- A firewall do computador tem de permitir a porta, normalmente a 8420.
- Alguns routers sem fios impedem os dispositivos de comunicarem entre si. A opção chama-se muitas vezes «isolamento de clientes».

### A consola pede uma palavra-passe que não definiu

Sem palavra-passe, a consola só se abre no endereço exato que o Cantara mostra. Defina uma palavra-passe se quiser usar outro endereço.

### Não é possível guardar alterações no servidor

Talvez só tenha autorização para ler a biblioteca. Pergunte a quem administra o servidor. Se a sua sessão tiver expirado, inicie-a de novo nas definições.

## Definições

### Onde estão guardadas as definições {#settings-folder}

| Sistema | Pasta |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux com Flatpak | `~/.var/app/app.cantara.Cantara/config/cantara` |

O ficheiro chama-se `settings.json`. Feche o Cantara antes de o copiar. Os cânticos não estão aí, mas nos seus repositórios.

### O Cantara avisa que não consegue ler as definições

O Cantara usa então o estado do último arranque sem erros ou, se não houver nenhum, os valores predefinidos. O ficheiro danificado é conservado, e o seu nome aparece na mensagem. Os seus cânticos não são afetados.

## O registo

Se um erro persistir, guarde o registo com *Guardar o registo…* em *Definições → Sobre o programa* e [comunique o problema](help).
