# AI Snake Live

لعبة Snake ذاتية الحركة للبث المباشر. الثعبان يخطط تلقائيًا نحو التفاحة باستخدام بحث مسار ومساحة آمنة، بينما يتعامل الخادم مع أحداث LIVE اختيارية عبر WebSocket.

## التشغيل

```bash
npm install
cp .env.example .env
npm start
```

افتح `http://localhost:3000`. زر **ملء الشاشة** مناسب للبث وOBS Browser Source.

## TikTok LIVE

الموصل الاختياري موجود في `tiktok-bridge.js` ويستخدم الحزمة المطلوبة `tiktok-live-connector`. لا يضع المشروع أي مفتاح أو سر في الواجهة، ولا يعتبر الموصل واجهة TikTok رسمية أو يضمن استمراريته؛ فعّل `TIKTOK_ENABLED=true` واسم المستخدم فقط عندما يكون مصدر التكامل متوافقًا مع شروط المنصة. عند فشل الاتصال تستمر اللعبة في وضع مستقل.

للاختبار دون بث، استخدم أزرار المحاكاة أو:

```bash
curl -X POST http://localhost:3000/api/simulate -H 'content-type: application/json' -d '{"type":"gift","user":"tester","value":2,"id":"demo-1"}'
```

الأحداث المقبولة: `follow`, `gift`, `like`, `comment`, `viewer`. يتم التحقق من النوع، إزالة التكرار، تقييد المعدل، وتحديد عدد العقبات.

## البنية

- `game.js`: دورة اللعبة والرسم وHUD والأحداث.
- `ai.js`: البحث والمساحة الآمنة واختيار الاتجاه.
- `tiktok-bridge.js`: WebSocket والتحقق والموصل الاختياري.
- `server.js`: Express وHealth endpoint ومحاكاة الأحداث.
- `style.css` و`index.html`: واجهة البث كاملة الشاشة.

## ملاحظات

اللعبة مصممة لتقليل مخاطر الاصطدام وليست ضمانًا للبقاء 100%. لا تُستخدم بيانات دخول أو أسرار في ملفات المتصفح.
