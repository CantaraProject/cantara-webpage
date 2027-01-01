// Was in den Beispieldateien der Bildschirmfotos steht, je Sprache.
// `bible` und `second` sind Dateien von https://ebible.org/Scriptures/.
const common = { songs: ['Blessed Assurance', 'Amazing Grace', 'Be Thou My Vision'], find: 'Amazing', library: 'en', second: 'eng-kjv' };

export default {
  de: {
    locale: 'de-DE', library: 'de', bible: 'deu1912', second: 'eng-web', find: 'EG 331',
    songs: ['Großer Gott, wir loben dich', 'Lobe den Herren, den mächtigen König der Ehren', 'Befiehl du deine Wege'],
    sermon: ['Predigt', 'Der wahre Weinstock', ['Bleiben', 'Frucht bringen', 'Freude'], 'Johannes 15,1–8'],
    notices: ['Ankündigungen', ['Herzlich willkommen!', 'Der Gottesdienst beginnt um 10 Uhr.'], ['Kirchenkaffee', 'Nach dem Gottesdienst im Foyer'], ['Sommerfreizeit', '12.–19. Juli · Anmeldung am Büchertisch']],
    creed: ['Glaubensbekenntnis', 'Ich glaube an Gott,\nden Vater, den Allmächtigen,\nden Schöpfer des Himmels und der Erde.', 'Und an Jesus Christus,\nseinen eingeborenen Sohn, unsern Herrn …'],
    order: 'Gottesdienst 10 Uhr', reading: 'Lesung', people: ['Anna Berger', 'Musikteam'],
  },
  en: {
    ...common, locale: 'en-US', bible: 'eng-web',
    sermon: ['Sermon', 'The true vine', ['Remain', 'Bear fruit', 'Joy'], 'John 15:1–8'],
    notices: ['Announcements', ['Welcome!', 'The service begins at 10 a.m.'], ['Coffee and tea', 'After the service in the foyer'], ['Summer camp', '12–19 July · Sign up at the book table']],
    creed: ['Creed', 'I believe in God,\nthe Father almighty,\ncreator of heaven and earth.', 'I believe in Jesus Christ,\nhis only Son, our Lord …'],
    order: 'Service 10 a.m.', reading: 'Reading', people: ['Anna Berger', 'Music team'],
  },
  es: {
    ...common, locale: 'es-ES', bible: 'spaRV1909',
    sermon: ['Predicación', 'La vid verdadera', ['Permanecer', 'Dar fruto', 'Gozo'], 'Juan 15:1–8'],
    notices: ['Anuncios', ['¡Bienvenidos!', 'El culto empieza a las 10:00.'], ['Café', 'Después del culto en el vestíbulo'], ['Campamento de verano', '12–19 de julio · Inscripción en la mesa de libros']],
    creed: ['Credo', 'Creo en Dios,\nPadre todopoderoso,\ncreador del cielo y de la tierra.', 'Creo en Jesucristo,\nsu único Hijo, nuestro Señor…'],
    order: 'Culto 10:00', reading: 'Lectura', people: ['Anna Berger', 'Equipo de música'],
  },
  pt: {
    ...common, locale: 'pt-PT', bible: 'porbr2018',
    sermon: ['Pregação', 'A videira verdadeira', ['Permanecer', 'Dar fruto', 'Alegria'], 'João 15:1–8'],
    notices: ['Anúncios', ['Bem-vindos!', 'O culto começa às 10h00.'], ['Café', 'Depois do culto, no átrio'], ['Campo de verão', '12–19 de julho · Inscrições na mesa dos livros']],
    creed: ['Credo', 'Creio em Deus,\nPai todo-poderoso,\ncriador do céu e da terra.', 'E em Jesus Cristo,\nseu único Filho, nosso Senhor…'],
    order: 'Culto 10h00', reading: 'Leitura', people: ['Anna Berger', 'Equipa de música'],
  },
  fr: {
    ...common, locale: 'fr-FR', bible: 'fraLSG',
    sermon: ['Prédication', 'Le vrai cep', ['Demeurer', 'Porter du fruit', 'La joie'], 'Jean 15.1–8'],
    notices: ['Annonces', ['Bienvenue !', 'Le culte commence à 10 h.'], ['Café', 'Après le culte dans le hall'], ['Camp d’été', '12–19 juillet · Inscription à la table des livres']],
    creed: ['Credo', 'Je crois en Dieu,\nle Père tout-puissant,\ncréateur du ciel et de la terre.', 'Je crois en Jésus-Christ,\nson Fils unique, notre Seigneur…'],
    order: 'Culte 10 h', reading: 'Lecture', people: ['Anna Berger', 'Équipe musicale'],
  },
  uk: {
    ...common, locale: 'uk-UA', bible: 'ukr1871',
    sermon: ['Проповідь', 'Правдива виноградина', ['Перебувати', 'Приносити плід', 'Радість'], 'Івана 15:1–8'],
    notices: ['Оголошення', ['Ласкаво просимо!', 'Богослужіння починається о 10:00.'], ['Кава і чай', 'Після богослужіння у фоє'], ['Літній табір', '12–19 липня · Запис біля книжкового столика']],
    creed: ['Символ віри', 'Вірую в Бога,\nОтця Вседержителя,\nТворця неба і землі.', 'І в Ісуса Христа,\nЙого єдиного Сина, Господа нашого…'],
    order: 'Богослужіння 10:00', reading: 'Читання', people: ['Anna Berger', 'Музична команда'],
  },
  ru: {
    ...common, locale: 'ru-RU', bible: 'russyn',
    sermon: ['Проповедь', 'Истинная лоза', ['Пребывать', 'Приносить плод', 'Радость'], 'Иоанна 15:1–8'],
    notices: ['Объявления', ['Добро пожаловать!', 'Богослужение начинается в 10:00.'], ['Кофе и чай', 'После богослужения в фойе'], ['Летний лагерь', '12–19 июля · Запись у книжного столика']],
    creed: ['Символ веры', 'Верую в Бога,\nОтца Всемогущего,\nТворца неба и земли.', 'И в Иисуса Христа,\nединственного Его Сына, Господа нашего…'],
    order: 'Богослужение 10:00', reading: 'Чтение', people: ['Anna Berger', 'Музыкальная команда'],
  },
  ar: {
    ...common, locale: 'ar', bible: 'arb-vd', rtl: true,
    sermon: ['العظة', 'الكرمة الحقيقية', ['الثبات', 'الإثمار', 'الفرح'], 'يوحنا 15: 1–8'],
    notices: ['إعلانات', ['أهلًا وسهلًا بكم!', 'يبدأ الاجتماع الساعة 10.'], ['قهوة وشاي', 'بعد الاجتماع في البهو'], ['المخيم الصيفي', '12–19 تموز · التسجيل عند طاولة الكتب']],
    creed: ['قانون الإيمان', 'أؤمن بالله\nالآب القادر على كل شيء،\nخالق السماء والأرض.', 'وبيسوع المسيح\nابنه الوحيد ربنا…'],
    order: 'اجتماع الساعة 10', reading: 'القراءة', people: ['Anna Berger', 'فريق الموسيقى'],
  },
  fa: {
    ...common, locale: 'fa-IR', bible: 'pesOPV', rtl: true,
    sermon: ['موعظه', 'تاک حقیقی', ['ماندن', 'میوه آوردن', 'شادی'], 'یوحنا ۱۵: ۱–۸'],
    notices: ['اعلانات', ['خوش آمدید!', 'جلسه ساعت ۱۰ آغاز می‌شود.'], ['قهوه و چای', 'پس از جلسه در سرسرا'], ['اردوی تابستانی', '۲۱ تا ۲۸ تیر · ثبت‌نام کنار میز کتاب']],
    creed: ['اعتقادنامه', 'من ایمان دارم به خدای پدر\nقادر مطلق،\nخالق آسمان و زمین.', 'و به پسر یگانهٔ او\nخداوند ما عیسی مسیح…'],
    order: 'جلسهٔ ساعت ۱۰', reading: 'قرائت', people: ['Anna Berger', 'گروه موسیقی'],
  },
  zh: {
    ...common, locale: 'zh-CN', bible: 'cmn-cu89s',
    sermon: ['讲道', '真葡萄树', ['常在主里', '多结果子', '喜乐'], '约翰福音 15:1–8'],
    notices: ['报告事项', ['欢迎！', '聚会上午 10 点开始。'], ['茶点', '聚会后在大厅'], ['夏令营', '7 月 12–19 日 · 请在书桌处报名']],
    creed: ['使徒信经', '我信上帝，\n全能的父，\n创造天地的主。', '我信我主耶稣基督，\n上帝的独生子……'],
    order: '主日聚会 10 点', reading: '读经', people: ['Anna Berger', '音乐团队'],
  },
};
