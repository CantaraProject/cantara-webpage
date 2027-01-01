---
title: "Gerir um servidor Cantara"
linkTitle: "Gerir um servidor"
description: "Instalação com Docker, HTTPS, membros e permissões, início de sessão, correio e cópias de segurança."
weight: 120
part: 4
---

Este capítulo é para quem administra um servidor. Convém estar familiarizado com a linha de comandos e com o Docker.

## Requisitos

- um servidor com Docker e Docker Compose
- um domínio próprio com certificado, para funcionar com HTTPS
- espaço suficiente para os ficheiros, sobretudo para os vídeos

O servidor guarda utilizadores, versões e alinhamentos no PostgreSQL. Os cânticos e outros ficheiros estão num diretório ou num armazenamento compatível com S3.

## Instalação com Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

Abra `deploy/.env` e indique pelo menos estes valores:

| Variável | Significado |
|---|---|
| `POSTGRES_PASSWORD` | palavra-passe da base de dados, só letras e algarismos |
| `CANTARA_PUBLIC_URL` | endereço em que se acede ao servidor, sem barra no fim |
| `CANTARA_TENANT_NAME` | nome da sua igreja |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | correio eletrónico do primeiro administrador |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | a sua palavra-passe para o primeiro início de sessão, pelo menos 10 caracteres |

Depois inicie o servidor:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

Da primeira vez, a imagem é construída na sua máquina, o que pode demorar um pouco. Depois disso, o servidor responde em `http://localhost:8080`. Inicie sessão como administrador e mude a palavra-passe.

> [!WARNING]
> No ficheiro de exemplo, as palavras-passe estão vazias. Escolha as suas, por exemplo com `openssl rand -hex 24`. Sem uma palavra-passe de administrador escolhida por si, o servidor não arranca.

De início, o servidor só é acessível a partir do computador em que funciona. Os outros dispositivos ligam-se através de um proxy inverso, como mostra a secção seguinte. Só para um ensaio na própria rede, abra-o com `CANTARA_BIND=0.0.0.0`. As palavras-passe são então transmitidas sem cifra.

## HTTPS com um proxy inverso

Ponha à frente do servidor um proxy inverso com TLS. Um exemplo para o nginx:

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name songs.example.org;

    ssl_certificate     /etc/letsencrypt/live/songs.example.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/songs.example.org/privkey.pem;

    client_max_body_size 2g;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 1h;
    }
}
```

As linhas com `Upgrade` são necessárias para as apresentações partilhadas. Defina ainda em `deploy/.env`:

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
```

Se o endereço começar por `https://`, o servidor supõe que há um proxy à frente e conta as tentativas de início de sessão também por endereço de rede. Se não for o caso, defina `CANTARA_BEHIND_PROXY=false`. Deixe `CANTARA_BIND` no valor predefinido, para que a porta 8080 não fique também acessível do exterior.

## Membros, grupos e bibliotecas {#admin}

A administração abre-se no navegador em `/admin`, ou na aplicação com *Administrar* nas definições do servidor.

1. **Criar uma biblioteca:** *Nova biblioteca*, e depois acrescentar ficheiros. Um ficheiro ZIP é importado como coleção completa.
2. **Formar grupos,** por exemplo «Técnica» e «Música». Um grupo pode ter um responsável que convida outras pessoas.
3. **Convidar pessoas:** Se o correio não estiver configurado, recebe uma ligação para partilhar. Só é mostrada uma vez.
4. **Partilhar uma biblioteca** com pessoas ou grupos:

| Permissão | Permite |
|---|---|
| pode ler | usar os cânticos |
| pode alterar | também editar e enviar |
| também pode partilhar | também dar permissões a outros |

Os administradores podem sempre fazer tudo na sua organização. As permissões valem para bibliotecas inteiras. Se só algumas pessoas devem ver um cântico, ponha-o numa biblioteca própria.

### Valores para a organização {#defaults}

Na mesma página, os administradores definem ainda:

- *Apresentações partilhadas*: o que os membros podem fazer com uma apresentação partilhada enquanto não se escolher outra coisa ao partilhar. Os níveis são explicados em [Usar um servidor Cantara](handbook/server-use#order).
- *Tamanho máximo dos ficheiros*: em megabytes, para cânticos, imagens, vídeos e os restantes tipos de ficheiro. Se nada for indicado, cânticos e textos Markdown podem ter 5 MB, e tudo o resto o que o servidor permitir.
- *Contas neste servidor*: só para a pessoa que gere o servidor. Aqui bloqueia contas e cria com *Ligação para uma nova palavra-passe* uma ligação para quem esqueceu a palavra-passe.

As [traduções da Bíblia](handbook/bible) são colocadas numa biblioteca, tal como os cânticos. Ficam disponíveis para todos os que podem ler essa biblioteca.

## Convites por correio eletrónico

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` usa a porta 587 e `tls` a 465. Se uma mensagem não puder ser enviada, o convite continua válido e entrega a ligação à mão.

Com o envio de correio eletrónico configurado, os novos utilizadores confirmam também o seu endereço, e uma palavra-passe esquecida pode ser reposta sem a sua ajuda.

## Início de sessão com contas existentes (OpenID Connect)

Se a sua igreja já tiver um início de sessão central como o Keycloak ou o Authentik, ligue-o na administração, em *Início de sessão através do seu próprio diretório*. Precisa do emissor (issuer), do ID de cliente e, se for o caso, do segredo do cliente. Registe no fornecedor o endereço de redirecionamento que é mostrado.

Se quiser, quem iniciar sessão por essa via torna-se membro mesmo sem convite. Com `CANTARA_PASSWORD_LOGIN=false` desativa por completo o início de sessão com palavra-passe. Verifique antes que o acesso através do fornecedor funciona.

## Outras definições

| Variável | Valor inicial | Significado |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | permitir contas também sem convite |
| `CANTARA_ALLOW_SHARING` | `true` | partilhar apresentações por ligação |
| `CANTARA_SINGLE_TENANT` | `true` | uma organização por servidor, `false` para várias |
| `CANTARA_DATA` | volume do Docker | diretório dos ficheiros, por exemplo `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 GiB | tamanho máximo de um ficheiro, pode ser mais limitado [por tipo de ficheiro](#defaults) |
| `CANTARA_MAX_ORGANISATION_BYTES` | sem limite | espaço por organização |
| `CANTARA_SESSION_DAYS` | 30 | dias até terminar a sessão de um navegador sem uso |
| `CANTARA_PROGRAM_DAYS` | 180 | o mesmo para a aplicação instalada |

As variáveis do armazenamento S3 começam por `CANTARA_S3_`. Todas estão explicadas em [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example).

## Cópias de segurança {#backup}

Uma cópia completa é composta pela base de dados e pelos ficheiros. As duas coisas andam juntas.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

Copie também o diretório de `CANTARA_DATA`, o volume do Docker ou o armazenamento S3. Guarde a cópia noutro dispositivo e ensaie a recuperação antes de precisar dela.

## Atualizar

Faça primeiro uma cópia de segurança. Depois:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

O servidor faz sozinho as alterações na base de dados ao iniciar. Atualize as aplicações instaladas mais ou menos ao mesmo tempo, para que ambos os lados conheçam os mesmos tipos de ficheiro.

## Para programadores

Cada servidor descreve a sua interface em `/api/v1/docs`; o documento OpenAPI está em `/api/v1/openapi.json`. Para a monitorização servem `/healthz` e `/readyz`. O servidor é publicado sob a AGPL, versão 3 ou posterior. Quem oferecer pela rede uma versão modificada tem de disponibilizar o seu código-fonte.
