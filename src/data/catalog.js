// ==========================================================
// DO'KON MA'LUMOTLARI (bitta joyda)
// Bu fayldan ham sayt (ProductCard.jsx, Savat.jsx), ham Vercel serveri
// (api/send-order.js) foydalanadi. Narx yoki promo kodni shu yerda o'zgartirsangiz,
// sayt ham, Telegramga ketadigan buyurtma ham bir xil hisoblaydi.
// DIQQAT: bu faylda faqat oddiy JavaScript bo'lsin (JSX va import yo'q).
// ==========================================================

// Doimiy chegirma -20% (dizayndagidek)
export const DISCOUNT = 0.2;

// PROMO KODLAR: kod -> qo'shimcha chegirma foizi.
// Yangi promo kod qo'shish uchun shu yerga yangi qator yozing (katta harflar bilan).
export const PROMO_CODES = {
  PIKNIK10: 10,
  CAMP15: 15,
  UZ20: 20,
};

// Hamma mahsulotlar bitta joyda. Yangi mahsulot qo'shish uchun shu yerga yangi qator yozing.
// id har bir mahsulotda BOSHQA-BOSHQA bo'lishi shart (savatda shu bilan ajratiladi).
export const PRODUCTS = [
  { id: 1, nameKey: 'p1', name: 'Chodir', image: '/Chodirr.png', price: 120, rating: 4.5 },
  { id: 2, nameKey: 'p2', name: 'Yig‘iladigan kreslo', image: '/yigiladigan kireslo.png', price: 240, rating: 3.5 },
  { id: 3, nameKey: 'p3', name: 'Qulay lager kreslosi', image: '/qulay.png', price: 180, rating: 4.5 },
  { id: 4, nameKey: 'p4', name: 'Yotish uchun sumka', image: '/uhlash.png', price: 130, rating: 4.5 },
  { id: 5, nameKey: 'p5', name: "Ko'chma oshxona stoli", image: '/kochma.png', price: 212, rating: 5 },
  { id: 6, nameKey: 'p6', name: 'Katta chodir', image: '/kotta.png', price: 145, rating: 4 },
  { id: 7, nameKey: 'p7', name: 'Katta hajmli sumka', image: '/sumka.png', price: 80, rating: 3 },
  { id: 8, nameKey: 'p8', name: "Lager uchun o'choq", image: '/ochoq.png', price: 210, rating: 4.5 },
];
