---
title: "إدارة خادم Cantara"
linkTitle: "إدارة خادم"
description: "التثبيت باستخدام Docker وHTTPS، والأعضاء والصلاحيات، وتسجيل الدخول، والبريد، والنسخ الاحتياطي."
weight: 12
part: 4
---

هذا الفصل لمن يديرون خادمًا. ويُستحسن أن تكون لديك معرفة بسطر الأوامر وبـ Docker.

## المتطلبات

- خادم فيه Docker وDocker Compose
- نطاق خاص بشهادة، للعمل عبر HTTPS
- مساحة كافية للملفات، ولا سيما الفيديو

يحفظ الخادم المستخدمين والنسخ والبرامج في PostgreSQL. أما الترانيم والملفات الأخرى ففي مجلد أو في مساحة تخزين متوافقة مع S3.

## التثبيت باستخدام Docker

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cp deploy/.env.example deploy/.env
```

افتح `deploy/.env` واملأ هذه القيم على الأقل:

| المتغير | المعنى |
|---|---|
| `POSTGRES_PASSWORD` | كلمة مرور قاعدة البيانات |
| `CANTARA_PUBLIC_URL` | العنوان الذي يُوصَل به إلى الخادم، دون شرطة مائلة في آخره |
| `CANTARA_TENANT_NAME` | اسم كنيستك |
| `CANTARA_BOOTSTRAP_ADMIN_EMAIL` | البريد الإلكتروني لأول مدير |
| `CANTARA_BOOTSTRAP_ADMIN_PASSWORD` | كلمة مروره لأول تسجيل دخول |

ثم شغّل الخادم:

```bash
docker compose -f deploy/docker-compose.yml up -d
```

في المرة الأولى تُبنى الصورة على جهازك، وقد يستغرق ذلك بعض الوقت. بعدها يستجيب الخادم على `http://localhost:8080`. سجّل الدخول مديرًا وغيّر كلمة المرور.

> [!WARNING]
> في ملف المثال قيم مؤقتة مثل `change-me`. استبدلها كلها قبل أن يصبح الخادم متاحًا من الإنترنت.

## HTTPS بواسطة وكيل عكسي

ضع أمام الخادم وكيلًا عكسيًا يدعم TLS. مثال لبرنامج nginx:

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

الأسطر التي فيها `Upgrade` لازمة للعروض المشتركة. وأضف كذلك في `deploy/.env`:

```ini
CANTARA_PUBLIC_URL=https://songs.example.org
CANTARA_BEHIND_PROXY=true
```

لا تفعّل `CANTARA_BEHIND_PROXY` إلا إذا كان أمام الخادم وكيل فعلًا. فعندئذ يحسب الخادم محاولات تسجيل الدخول بحسب عنوان الشبكة أيضًا. واحرص على ألا يكون المنفذ 8080 متاحًا من الخارج إلى جانب ذلك.

## الأعضاء والمجموعات والمكتبات {#admin}

تُفتح صفحة الإدارة في المتصفح على `/admin`، أو في البرنامج بالزر *إدارة* في إعدادات الخادم.

1. **إنشاء مكتبة:** *مكتبة جديدة*، ثم أضف الملفات. ويُستورد ملف ZIP مجموعةً كاملة.
2. **تكوين مجموعات،** مثل «الفريق التقني» و«الموسيقى». ويمكن أن يكون للمجموعة مسؤول يدعو آخرين.
3. **دعوة أشخاص:** إذا لم يُضبط البريد، حصلت على رابط ترسله بنفسك. ولا يظهر إلا مرة واحدة.
4. **إتاحة مكتبة** لأشخاص أو مجموعات:

| الصلاحية | ما تسمح به |
|---|---|
| يمكنه القراءة | استخدام الترانيم |
| يمكنه التعديل | التحرير والرفع أيضًا |
| يمكنه المشاركة أيضًا | منح الصلاحيات للآخرين أيضًا |

للمديرين في مؤسستهم كل الصلاحيات دائمًا. وتسري الصلاحيات على مكتبات كاملة. فإذا كان ينبغي ألا يرى ترنيمة إلا قليلون، فضعها في مكتبة مستقلة.

## الدعوات بالبريد الإلكتروني

```ini
CANTARA_SMTP_HOST=smtp.example.org
CANTARA_SMTP_SECURITY=starttls
CANTARA_SMTP_USERNAME=cantara
CANTARA_SMTP_PASSWORD=secret
CANTARA_MAIL_FROM=Cantara <cantara@example.org>
```

يستخدم `starttls` المنفذ 587 ويستخدم `tls` المنفذ 465. وإذا تعذّر إرسال رسالة، بقيت الدعوة صالحة وسلّمت الرابط بنفسك.

## تسجيل الدخول بحسابات قائمة (OpenID Connect)

إذا كان لدى كنيستك تسجيل دخول مركزي مثل Keycloak أو Authentik، فاربطه في صفحة الإدارة تحت *تسجيل الدخول عبر دليل المستخدمين الخاص بكم*. تحتاج إلى جهة الإصدار (issuer) ومعرّف العميل، وإلى سر العميل إن لزم. وسجّل لدى المزوّد عنوان إعادة التوجيه الظاهر.

وإن شئت، أصبح كل من يسجّل الدخول بهذه الطريقة عضوًا دون دعوة. وبالقيمة `CANTARA_PASSWORD_LOGIN=false` توقف تسجيل الدخول بكلمة المرور كليًا. تأكد قبل ذلك من أن الدخول عبر المزوّد يعمل.

## إعدادات أخرى

| المتغير | القيمة الأولية | المعنى |
|---|---|---|
| `CANTARA_ALLOW_REGISTRATION` | `false` | السماح بإنشاء حسابات دون دعوة |
| `CANTARA_ALLOW_SHARING` | `true` | مشاركة العروض برابط |
| `CANTARA_SINGLE_TENANT` | `true` | مؤسسة واحدة لكل خادم، و`false` لعدة مؤسسات |
| `CANTARA_DATA` | وحدة تخزين Docker | مجلد الملفات، مثل `/srv/cantara/files` |
| `CANTARA_MAX_UPLOAD_BYTES` | 2 غيبيبايت | أكبر حجم للملف |
| `CANTARA_MAX_ORGANISATION_BYTES` | بلا حد | المساحة لكل مؤسسة |
| `CANTARA_SESSION_DAYS` | 30 | عدد الأيام حتى يُسجَّل خروج متصفح غير مستخدم |
| `CANTARA_PROGRAM_DAYS` | 180 | الأمر نفسه للبرنامج المثبَّت |

تبدأ متغيرات تخزين S3 بـ `CANTARA_S3_`. وجميعها مشروحة في [`deploy/.env.example`](https://github.com/CantaraProject/Cantara/blob/master/deploy/.env.example).

## النسخ الاحتياطي {#backup}

تتكون النسخة الكاملة من قاعدة البيانات والملفات. ولا غنى لإحداهما عن الأخرى.

```bash
docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U cantara cantara > cantara.sql
```

انسخ أيضًا المجلد المحدد في `CANTARA_DATA` أو وحدة تخزين Docker أو مساحة S3. احفظ النسخة على جهاز آخر، وجرّب الاستعادة قبل أن تحتاج إليها.

## التحديث

أنشئ نسخة احتياطية أولًا. ثم:

```bash
git pull
docker compose -f deploy/docker-compose.yml up -d --build
```

يُجري الخادم التغييرات في قاعدة البيانات بنفسه عند التشغيل. وحدّث البرامج المثبَّتة في الوقت نفسه تقريبًا، ليعرف الطرفان أنواع الملفات نفسها.

## للمطورين

يصف كل خادم واجهته البرمجية على `/api/v1/docs`، ومستند OpenAPI على `/api/v1/openapi.json`. وللمراقبة العنوانان `/healthz` و`/readyz`. يصدر الخادم برخصة AGPL، الإصدار 3 أو أحدث. وعلى من يقدّم نسخة معدّلة عبر الشبكة أن يتيح شيفرتها المصدرية.
