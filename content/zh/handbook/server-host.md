---
title: 架设 Cantara 服务器
linkTitle: 架设服务器
description: 用 Docker 安装，配置 HTTPS、成员与权限、登录、邮件和备份。
weight: 120
part: 4
---

本章写给管理服务器的人，需要熟悉命令行和 Docker。

## 准备

- 一台装有 Docker 和 Docker Compose 的服务器
- 用于 HTTPS 的域名和证书
- 足够的存储空间，视频尤其占用空间

服务器用 PostgreSQL 保存用户、版本和流程。诗歌和其他文件存放在目录或兼容 S3 的存储中。

## 用 Docker 安装

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

打开 `deploy/.env`，至少填写以下各项：

| 变量 | 含义 |
|---|---|
| `POSTGRES_PASSWORD` | 数据库密码，只用字母和数字 |
| `CANTARA_PUBLIC_URL` | 服务器的访问网址，末尾不带斜杠 |
| `CANTARA_TENANT_NAME` | 教会名称 |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | 第一位管理员的电子邮箱 |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | 管理员首次登录的密码，至少 10 个字符 |

然后启动服务器：

```bash
docker compose -f deploy/docker-compose.yml up -d
```

第一次启动会在您的机器上构建镜像，需要一些时间。之后可以通过 `http://localhost:8080` 访问。请以管理员身份登录并更改密码。

> [!WARNING]
> 示例文件中的密码是空的。请自己设定，例如用 `openssl rand -hex 24` 生成。没有自己设定管理员密码，服务器不会启动。

服务器起初只能在运行它的电脑上访问。其他设备要通过反向代理连接，见下一节。如果只是在自己的网络中试用，可以用 `CANTARA_BIND=0.0.0.0` 开放访问，但这时密码会以未加密的方式传输。

## 通过反向代理使用 HTTPS

请在服务器前面放置支持 TLS 的反向代理。以下是 nginx 的例子：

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

含有 `Upgrade` 的几行用于共享演示，不能省略。另外在 `deploy/.env` 中设置：

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
```

如果地址以 `https://` 开头，服务器会认为前面有代理，并按网络地址统计登录尝试。如果不是这样，请设置 `CANTARA_BEHIND_PROXY=false`。`CANTARA_BIND` 请保留默认值，以免外部还能直接访问 8080 端口。

## 成员、小组与资料库 {#admin}

在浏览器中打开 `/admin`，或在软件的服务器设置中单击 *管理*，即可进入管理页面。

1. **创建资料库**：单击 *新建资料库*，然后添加文件。ZIP 压缩包会作为整个资料库导入。
2. **建立小组**：例如“音控组”和“诗歌组”。小组可以有负责人，负责人可以邀请其他人。
3. **邀请成员**：如果没有配置邮件，您会得到一个可以转发的链接。链接只显示一次。
4. **开放资料库**：可以开放给个人或小组：

| 权限 | 可以做什么 |
|---|---|
| 可以读取 | 使用诗歌 |
| 可以修改 | 另外可以编辑和上传 |
| 还可以分享 | 另外可以给别人授权 |

管理员在自己的组织内拥有全部权限。权限针对整个资料库。如果某首诗歌只供少数人查看，请把它放在单独的资料库中。

### 组织的默认设置 {#defaults}

管理员在同一页面上还可以设置：

- *共享的演示*：共享时没有另外选择的情况下，成员对共享的演示可以做什么。各个级别见[使用 Cantara 服务器](handbook/server-use#order)。
- *文件大小上限*：以 MB 为单位，分别用于诗歌、图片、视频和其他类型的文件。不填写时，诗歌和 Markdown 文本最大 5 MB，其他文件以服务器允许的大小为限。
- *此服务器上的账号*：只供运行服务器的人使用。在这里可以停用账号，并用 *新密码链接* 为忘记密码的人创建链接。

[圣经译本](handbook/bible)和诗歌一样放进资料库，所有能读取这个资料库的人都可以使用。

## 用邮件发送邀请

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` 使用 587 端口，`tls` 使用 465 端口。如果邮件发送失败，邀请仍然有效，您可以手动转发链接。

设置好邮件发送后，新用户还会确认自己的邮箱地址，忘记的密码也可以自行重设，不需要您帮忙。

## 使用现有账号登录（OpenID Connect）

如果教会已有 Keycloak 或 Authentik 之类的统一登录系统，可以在管理页面中连接。您需要 issuer、client ID，必要时还有 client secret。请把页面上显示的回调网址登记到登录系统中。

您可以选择让所有通过该系统登录的人自动成为成员，不需要邀请。设置 `CANTARA_PASSWORD_LOGIN=false` 会完全关闭密码登录，在此之前请确认统一登录可以正常使用。

## 其他设置

| 变量 | 默认值 | 含义 |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | 没有邀请也可以注册 |
| `CANTARA_ALLOW_SHARING` | `true` | 允许通过链接共享演示 |
| `CANTARA_SINGLE_TENANT` | `true` | 每台服务器一个组织，`false` 表示多个 |
| `CANTARA_DATA` | Docker 卷 | 文件目录，例如 `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 GiB | 允许的最大文件，还可以[按文件类型](#defaults)进一步限制 |
| `CANTARA_MAX_ORGANISATION_BYTES` | 不限 | 每个组织的存储空间 |
| `CANTARA_SESSION_DAYS` | 30 | 浏览器闲置多少天后退出登录 |
| `CANTARA_PROGRAM_DAYS` | 180 | 安装版闲置多少天后退出登录 |

S3 存储的变量以 `CANTARA_S3_` 开头。所有变量在 [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example) 中都有说明。

## 备份 {#backup}

完整的备份包括数据库和文件，两者缺一不可。

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

此外，请备份 `CANTARA_DATA` 指定的目录、Docker 卷或 S3 存储。备份应存放在另一台设备上，并请提前练习一次恢复。

## 更新

先做备份，然后运行：

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

服务器启动时会自动更新数据库结构。请在差不多的时间更新各台电脑上的 Cantara，让两边支持相同的文件类型。

## 开发者信息

每台服务器都在 `/api/v1/docs` 提供接口文档，OpenAPI 文件在 `/api/v1/openapi.json`。监控可以使用 `/healthz` 和 `/readyz`。服务器采用 AGPL 第 3 版或更新版本。如果通过网络提供修改过的版本，必须公开相应的源代码。
