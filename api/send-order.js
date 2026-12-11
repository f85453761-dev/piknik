// ==========================================================
// VERCEL SERVERLESS FUNKSIYASI: POST /api/send-order
// Sayt (Savat.jsx) buyurtmani shu yerga yuboradi, bu funksiya Telegram botga uzatadi.
//
// Bot tokeni FAQAT shu serverda turadi (Vercel > Settings > Environment Variables):
//   TELEGRAM_BOT_TOKEN  - BotFather bergan token
//   TELEGRAM_CHAT_ID    - buyurtmalar boradigan chat id (bir nechta bo'lsa vergul bilan: 123,-100456)
// Token brauzer kodiga HECH QACHON tushmaydi.
//
// Xavfsizlik: narxlar va jami summa mijozdan olinmaydi, server o'zi
// src/data/catalog.js dagi narxlar bo'yicha qayta hisoblaydi.
// ==========================================================

import { PRODUCTS, PROMO_CODES, DISCOUNT } from '../src/data/catalog.js';
import translations from '../src/i18n/translations.js';

const MAX_ITEMS = 30; // savatda ko'pi bilan nechta xil mahsulot
const MAX_QTY = 99; // bitta mahsulotdan ko'pi bilan nechta

// Mijoz yozgan matnni tozalaydi: ortiqcha bo'shliqlarni olib tashlaydi va uzunligini cheklaydi
const clean = (value, max) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

// Telefon: faqat raqam, +, bo'shliq, qavs va chiziqcha. Kamida 9 ta raqam bo'lishi kerak.
const isPhoneValid = (phone) => {
  const digits = phone.replace(/\D/g, '');
  return /^[0-9+()\-\s]{7,20}$/.test(phone) && digits.length >= 9 && digits.length <= 15;
};

const LANG_NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };

// Telegram xabarini tayyorlaydi (operator uchun hamma vaqt o'zbekcha)
function buildMessage({ orderId, customer, lines, subtotal, discount, promo, promoDiscount, total, lang }) {
  const time = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Tashkent', hour12: false });
  return [
    `🛒 Yangi buyurtma #${orderId}`,
    `🕒 ${time}`,
    '',
    `👤 Ism: ${customer.ism}`,
    `📞 Telefon: ${customer.telefon}`,
    `📍 Manzil: ${customer.manzil}`,
    `💬 Xabar: ${customer.xabar || '-'}`,
    `🌐 Sayt tili: ${LANG_NAMES[lang] || lang}`,
    '',
    ...lines.map((l) => `• ${l.name} x${l.qty} = $${l.sum}`),
    '',
    `Oraliq jami: $${subtotal}`,
    `Chegirma (-${Math.round(DISCOUNT * 100)}%): -$${discount}`,
    ...(promo ? [`Promo kod ${promo.code} (-${promo.percent}%): -$${promoDiscount}`] : []),
    `✅ Jami: $${total}`,
  ].join('\n');
}

// Vercel va lokal (vite) uchun umumiy ishlovchi
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }

  // --- Server sozlamasi tekshiruvi ---
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = String(process.env.TELEGRAM_CHAT_ID || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!token || chatIds.length === 0) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return res.status(500).json({ ok: false, error: 'config' });
  }

  // --- Kelgan ma'lumotni o'qish ---
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

  const customer = {
    ism: clean(body.customer?.ism, 100),
    telefon: clean(body.customer?.telefon, 20),
    manzil: clean(body.customer?.manzil, 300),
    xabar: clean(body.customer?.xabar, 500),
  };
  if (!customer.ism || !customer.manzil) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }
  if (!isPhoneValid(customer.telefon)) {
    return res.status(400).json({ ok: false, error: 'phone' });
  }

  // --- Savat: faqat id va soni olinadi, narxni server katalogdan oladi ---
  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0 || rawItems.length > MAX_ITEMS) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

  const lines = [];
  for (const raw of rawItems) {
    const product = PRODUCTS.find((p) => p.id === Number(raw?.id));
    const qty = Math.floor(Number(raw?.qty));
    if (!product || !Number.isFinite(qty) || qty < 1 || qty > MAX_QTY) {
      return res.status(400).json({ ok: false, error: 'invalid' });
    }
    const name = translations.uz?.[product.nameKey] || product.name;
    const existing = lines.find((l) => l.id === product.id);
    if (existing) {
      existing.qty += qty;
      existing.sum = existing.qty * product.price;
    } else {
      lines.push({ id: product.id, name, qty, sum: qty * product.price, price: product.price });
    }
  }

  // --- Narxni qayta hisoblash (sayt bilan bir xil formula) ---
  const subtotal = lines.reduce((sum, l) => sum + l.sum, 0);
  const discount = Math.round(subtotal * DISCOUNT);
  const promoCode = clean(body.promo, 30).toUpperCase();
  const promo = promoCode && PROMO_CODES[promoCode] ? { code: promoCode, percent: PROMO_CODES[promoCode] } : null;
  const promoDiscount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
  const total = subtotal - discount - promoDiscount;

  const lang = ['uz', 'ru', 'en'].includes(body.lang) ? body.lang : 'uz';
  // Qisqa buyurtma raqami (mijozga ham ko'rsatiladi)
  const orderId = Date.now().toString(36).toUpperCase().slice(-6);

  const text = buildMessage({ orderId, customer, lines, subtotal, discount, promo, promoDiscount, total, lang });

  // --- Telegramga yuborish ---
  try {
    const results = await Promise.all(
      chatIds.map(async (chatId) => {
        const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        });
        if (!tg.ok) {
          // Tokenni logga yozmaymiz, faqat Telegram javobini
          console.error('Telegram xatosi:', tg.status, await tg.text().catch(() => ''));
        }
        return tg.ok;
      })
    );

    // Hech bo'lmasa bitta chatga yetib borgan bo'lsa buyurtma qabul qilingan hisoblanadi
    if (!results.some(Boolean)) {
      return res.status(502).json({ ok: false, error: 'telegram' });
    }
    return res.status(200).json({ ok: true, orderId });
  } catch (err) {
    console.error('Telegramga ulanib bo‘lmadi:', err?.message);
    return res.status(502).json({ ok: false, error: 'telegram' });
  }
}
