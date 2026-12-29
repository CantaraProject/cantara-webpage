---
title: "راه‌اندازی سرور Cantara"
linkTitle: "راه‌اندازی سرور"
description: "نصب با Docker، ‏HTTPS، اعضا و دسترسی‌ها، ورود، ایمیل و پشتیبان‌گیری."
weight: 12
part: 4
---

این فصل برای کسانی است که سروری را اداره می‌کنند. بهتر است با خط فرمان و Docker آشنا باشید.

## پیش‌نیازها

- سروری با Docker و Docker Compose
- دامنه‌ای از خودتان با گواهی، برای کار با HTTPS
- فضای کافی برای پرونده‌ها، به‌ویژه ویدئوها

سرور کاربران، نسخه‌ها و برنامه‌ها را در PostgreSQL نگه می‌دارد. سرودها و پرونده‌های دیگر در یک پوشه یا در فضای ذخیره‌سازی سازگار با S3 هستند.

## نصب با Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

`deploy/.env` را باز کنید و دست‌کم این مقدارها را پر کنید:

| متغیر | معنا |
|---|---|
| `POSTGRES_PASSWORD` | گذرواژهٔ پایگاه داده |
| `CANTARA_PUBLIC_URL` | نشانی دسترسی به سرور، بدون خط مورب در پایان |
| `CANTARA_TENANT_NAME` | نام کلیسای شما |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | ایمیل نخستین مدیر |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | گذرواژهٔ او برای نخستین ورود |

سپس سرور را اجرا کنید:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

بار نخست، ایمیج روی دستگاه شما ساخته می‌شود و این کار ممکن است کمی طول بکشد. پس از آن سرور در `http://localhost:8080` پاسخ می‌دهد. به عنوان مدیر وارد شوید و گذرواژه را عوض کنید.

> [!WARNING]
> در پروندهٔ نمونه مقدارهای موقتی مانند `change-me` هست. پیش از آنکه سرور از اینترنت در دسترس باشد، همهٔ آن‌ها را عوض کنید.

## HTTPS با پروکسی معکوس

جلوی سرور یک پروکسی معکوس با TLS بگذارید. نمونه‌ای برای nginx:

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

سطرهای دارای `Upgrade` برای ارائه‌های هم‌رسانی‌شده لازم‌اند. افزون بر آن در `deploy/.env` بنویسید:

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
CANTARA_BEHIND_PROXY=true
```

`CANTARA_BEHIND_PROXY` را تنها وقتی روشن کنید که واقعاً پروکسی در جلو باشد. آنگاه سرور تلاش‌های ورود را بر پایهٔ نشانی شبکه نیز می‌شمارد. مراقب باشید درگاه 8080 از بیرون هم در دسترس نباشد.

## اعضا، گروه‌ها و کتابخانه‌ها {#admin}

بخش مدیریت در مرورگر با `/admin` باز می‌شود، یا در برنامه با *مدیریت کردن* در تنظیمات سرور.

1. **ساختن کتابخانه:** *کتابخانهٔ جدید* و سپس افزودن پرونده‌ها. پروندهٔ ZIP به صورت مجموعه‌ای کامل وارد می‌شود.
2. **تشکیل گروه،** برای نمونه «فنی» و «موسیقی». گروه می‌تواند سرپرستی داشته باشد که دیگران را دعوت کند.
3. **دعوت از افراد:** اگر ایمیل تنظیم نشده باشد، پیوندی می‌گیرید که خودتان می‌فرستید. این پیوند تنها یک بار نمایش داده می‌شود.
4. **در اختیار گذاشتن کتابخانه** برای افراد یا گروه‌ها:

| دسترسی | چه چیزی مجاز است |
|---|---|
| می‌تواند بخواند | استفاده از سرودها |
| می‌تواند تغییر دهد | ویرایش و بارگذاری نیز |
| می‌تواند هم‌رسانی هم بکند | دادن دسترسی به دیگران نیز |

مدیران در سازمان خود همیشه همهٔ دسترسی‌ها را دارند. دسترسی برای کل کتابخانه است. اگر سرودی را تنها چند نفر باید ببینند، آن را در کتابخانه‌ای جداگانه بگذارید.

## دعوت با ایمیل

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

`starttls` از درگاه 587 و `tls` از درگاه 465 استفاده می‌کند. اگر پیامی فرستاده نشود، دعوت همچنان معتبر است و پیوند را خودتان می‌دهید.

## ورود با حساب‌های موجود (OpenID Connect)

اگر کلیسای شما از پیش ورود مرکزی مانند Keycloak یا Authentik دارد، آن را در بخش مدیریت، زیر *ورود از راه فهرست کاربران خودتان*، وصل کنید. به صادرکننده (issuer)، شناسهٔ کلاینت و در صورت لزوم رمز کلاینت نیاز دارید. نشانی بازگشتی را که نمایش داده می‌شود نزد ارائه‌کننده ثبت کنید.

اگر بخواهید، هر کس از این راه وارد شود بدون دعوت هم عضو می‌شود. با `CANTARA_PASSWORD_LOGIN=false` ورود با گذرواژه را کاملاً خاموش می‌کنید. پیش از آن مطمئن شوید ورود از راه ارائه‌کننده کار می‌کند.

## تنظیمات دیگر

| متغیر | مقدار آغازین | معنا |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | اجازهٔ ساختن حساب بدون دعوت |
| `CANTARA_ALLOW_SHARING` | `true` | هم‌رسانی ارائه با پیوند |
| `CANTARA_SINGLE_TENANT` | `true` | یک سازمان در هر سرور، `false` برای چند سازمان |
| `CANTARA_DATA` | والیوم Docker | پوشهٔ پرونده‌ها، برای نمونه `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 گیبی‌بایت | بیشترین اندازهٔ پرونده |
| `CANTARA_MAX_ORGANISATION_BYTES` | بدون محدودیت | فضای هر سازمان |
| `CANTARA_SESSION_DAYS` | 30 | روزهای مانده تا خروج مرورگر بی‌استفاده |
| `CANTARA_PROGRAM_DAYS` | 180 | همان برای برنامهٔ نصب‌شده |

متغیرهای ذخیره‌سازی S3 با `CANTARA_S3_` آغاز می‌شوند. همهٔ آن‌ها در [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example) توضیح داده شده‌اند.

## پشتیبان‌گیری {#backup}

پشتیبان کامل از پایگاه داده و پرونده‌ها تشکیل می‌شود. این دو به هم وابسته‌اند.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

پوشهٔ `CANTARA_DATA`، والیوم Docker یا فضای S3 را نیز رونوشت کنید. پشتیبان را روی دستگاهی دیگر نگه دارید و بازیابی را پیش از آنکه لازم شود بیازمایید.

## روزآمدسازی

نخست پشتیبان بگیرید. سپس:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

سرور هنگام اجرا تغییرهای پایگاه داده را خودش انجام می‌دهد. برنامه‌های نصب‌شده را نیز تقریباً هم‌زمان روزآمد کنید تا هر دو طرف گونه‌های یکسانی از پرونده را بشناسند.

## برای توسعه‌دهندگان

هر سرور رابط برنامه‌نویسی خود را در `/api/v1/docs` شرح می‌دهد و سند OpenAPI در `/api/v1/openapi.json` است. برای پایش، `/healthz` و `/readyz` هستند. سرور با مجوز AGPL نسخهٔ 3 یا جدیدتر منتشر می‌شود. هر کس نسخه‌ای تغییریافته را از راه شبکه ارائه کند، باید کد منبع آن را در دسترس بگذارد.
