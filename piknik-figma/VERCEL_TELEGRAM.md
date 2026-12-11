# Buyurtmalarni Telegram botga yuborish (Vercel)

Savatdagi buyurtma `Savat.jsx` → `/api/send-order` (Vercel funksiyasi, `api/send-order.js`) → Telegram bot yo'li bilan boradi.
Bot tokeni faqat serverda turadi, brauzer kodiga tushmaydi.

## 1. Bot yaratish
1. Telegramda **@BotFather** ga kiring → `/newbot` → nom va username bering.
2. U bergan **tokenni** saqlang (`123456789:AAxxxx...`).

## 2. Chat ID topish
- **O'zingizga kelishi uchun:** yangi botingizga kirib `/start` yozing, so'ng brauzerda oching:
  `https://api.telegram.org/bot<TOKEN>/getUpdates` → javobdagi `"chat":{"id": 123456789}` — shu chat id.
- **Guruhga kelishi uchun:** botni guruhga qo'shing, guruhda biror xabar yozing, yuqoridagi havolani oching.
  Guruh id si `-100...` bilan boshlanadi.
- Bir nechta joyga yuborish mumkin: `123456789,-1001234567890` (vergul bilan).

## 3. Vercel'ga joylash
1. Loyihani GitHub'ga yuklang (`node_modules` yuklanmaydi, `.gitignore` da bor).
2. vercel.com → **Add New → Project** → repozitoriyni tanlang. Framework: **Vite** (o'zi aniqlaydi).
3. **Settings → Environment Variables** ga ikkita qiymat kiriting:
   - `TELEGRAM_BOT_TOKEN` = bot tokeni
   - `TELEGRAM_CHAT_ID` = chat id
4. **Deploy** bosing. Qiymat o'zgartirsangiz — **Redeploy** qiling.

`vercel.json` /savat, /blog kabi sahifalar yangilanganda 404 bermasligi uchun kerak, o'chirmang.

## 4. Kompyuteringizda sinash (`npm run dev`)
Loyiha papkasida `.env.local` fayl yarating (namuna: `.env.example`):
```
TELEGRAM_BOT_TOKEN=123456789:AAxxxx...
TELEGRAM_CHAT_ID=123456789
```
`npm run dev` ni qayta ishga tushiring — `/api/send-order` lokalda ham ishlaydi.

## Muhim
- Narx, promo kod yoki mahsulot qo'shsangiz — faqat `src/data/catalog.js` da o'zgartiring.
  Server jami summani shu fayldan qayta hisoblaydi (mijoz narxni soxtalashtira olmaydi).
- Telegramga xabar har doim o'zbekcha boradi, mijoz tili alohida satrda ko'rsatiladi.
- Token chatda/gitda ochiq qolib ketsa, BotFather'da `/revoke` qiling.
