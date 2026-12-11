// Saytdagi barcha matnlar shu yerda: uz (O'zbekcha), ru (Ruscha), en (Inglizcha).
// Yangi matn qo'shish uchun uchala tilga ham bir xil kalit bilan yozing.
// Komponentda ishlatish: const { t } = useSettings();  ->  t('kalit')

const translations = {
  /* ===================== O'ZBEKCHA ===================== */

  
  uz: {
    // Banner va navbar
    bannerText: 'Ro‘yxatdan o‘ting va birinchi buyurtmangizga 20% chegirma oling.',
    bannerLink: 'Hozir ro‘yxatdan o‘tish',
    navHome: 'Bosh sahifa',
    navProducts: 'Mahsulotlar',
    navContact: 'Aloqa',
    navBlog: 'Blog',
    searchPlaceholder: 'Mahsulotlarni qidirish...',
    themeToDark: 'Tungi rejim',
    themeToLight: 'Kunduzgi rejim',

    // Hero
    heroTitle: 'Zor jihozlar bilan sarguzashtlarni kashf eting',
    heroDesc:
      'Sarguzasht ishqibozlari uchun mo‘ljallangan ochiq havoda kerakli jihozlarimizni kashf eting. Yuqori sifatli chodirlardan qulay lager anjomlarigacha, hammasi sizning tajribangizni yuksaltirish uchun.',
    heroBuy: 'Xarid qiling',
    heroBrands: 'Xalqaro brendlar',
    heroProducts: 'Yuqori sifatli mahsulotlar',
    heroClients: 'Baxtli mijozlar',

    // Kategoriyalar
    catTitle: 'Kategoriya va Mahsulotlar',
    catTents: 'Chodirlar',
    catFurniture: 'Mebel',
    catKitchen: 'Oshxona jihozlari',
    catBags: 'Yotish uchun sumkalar',

    // Mahsulotlar
    p1: 'Chodir',
    p2: 'Yig‘iladigan kreslo',
    p3: 'Qulay lager kreslosi',
    p4: 'Yotish uchun sumka',
    p5: 'Ko‘chma oshxona stoli',
    p6: 'Katta chodir',
    p7: 'Katta hajmli sumka',
    p8: 'Lager uchun o‘choq',
    viewAll: 'Barchasini ko‘rish',
    toast: 'Mahsulotingiz savatchaga tushdi ✓',

    // Tez-tez beriladigan savollar
    faqTitle: 'Tez-tez beriladigan savollar',
    faqQ1: 'Mahsulotlarni qanday buyurtma qilsa bo‘ladi?',
    faqA1:
      'Siz tanlagan mahsulotni savatchaga qo‘shib, to‘lov jarayonini davom ettirish orqali buyurtma qilishingiz mumkin.',
    faqPay: 'To‘lov usullari qanday?',

    // Akkordeon
    accSub: 'Batafsil ma’lumot uchun bosing',
    accQ1: 'To‘lov usuli qanday?',
    accA1:
      'Siz buyurtmalar uchun naqd pul, Click, Payme yoki bank kartasi (Uzcard / Humo) orqali to‘lov qilishingiz mumkin.',
    accQ2: 'Yetkazib berish qancha vaqt oladi?',
    accA2:
      'Yetkazib berish odatda 1–3 ish kuni ichida amalga oshiriladi. Viloyatlarga pochta yoki kuryer xizmati orqali jo‘natiladi.',
    accQ3: 'Mahsulotni almashtirish yoki qaytarish mumkinmi?',
    accA3:
      'Ha, mahsulot ishlatilmagan va asl ko‘rinishida bo‘lsa, olgan kuningizdan boshlab 7 kun ichida qaytarish yoki boshqasiga almashtirish mumkin.',
    accQ4: 'Chodir va lager jihozlariga kafolat bormi?',
    accA4:
      'Barcha asosiy jihozlar sifat tekshiruvidan o‘tadi va ishlab chiqarish nuqsonlariga qarshi kafolat bilan taqdim etiladi.',

    // Mijozlar fikri
    reviewsTitle: 'Bizning mamnun mijozlarimiz',
    review1:
      'Shop.co orqali olgan jihozlarim sifati va uslubi meni hayratda qoldirdi. Kundalik foydalanishdan tortib, maxsus tadbirlar uchun hamma narsa yuqori darajada!',
    review2:
      'Shaxsiy uslubimga mos keladigan jihozlarni topish qiyin edi, lekin Shop.co bilan tanishganimdan so‘ng, barcha kerakli narsalarni bir joydan topa oldim. Ularning tanlovi ajoyib!',
    review3:
      'Yangi va o‘ziga xos jihozlar qidirib yurganimda Shop.co saytini topdim. Ularning assortimentlari xilma-xil va dolzarb.',

    // Footer
    fCompany: 'KOMPANIYA',
    fAbout: 'Biz haqimizda',
    fFeatures: 'Xususiyatlar',
    fProcess: 'Ishlash jarayoni',
    fCareer: 'Karyera imkoniyatlari',
    fHelp: 'YORDAM',
    fSupport: 'Mijozlarni qo‘llab-quvvatlash',
    fDelivery: 'Yetkazib berish tafsilotlari',
    fTerms: 'Shartlar va qoidalar',
    fPrivacy: 'Maxfiylik siyosati',
    fQuestions: 'SAVOLLAR',
    fAccount: 'Hisob',
    fManageDelivery: 'Yetkazib berishni boshqarish',
    fOrders: 'Buyurtmalar',
    fPayments: 'To‘lovlar',
    fResources: 'RESURSLAR',
    fEbooks: 'Bepul e-kitoblar',
    fGuides: 'Dasturlash bo‘yicha qo‘llanmalar',
    fHowTo: 'Qanday foydalanish - Blog',
    fYoutube: 'YouTube pley-list',
    fRights: 'Shop.co © 2000-2023, Barcha huquqlar himoyalangan',

    // Aloqa
    contactHero: 'Biz bilan bog‘laning',
    contactTitle1: 'Keling, biz bilan',
    contactTitle2: 'gaplashaylik',
    contactDesc1: 'Savollar, sharhlar yoki takliflar?',
    contactDesc2: 'Shaklni to‘ldiring va biz tez orada bog‘lanamiz.',
    contactName: 'Ism',
    contactLast: 'Familiya*',
    contactEmail: 'Email*',
    contactPhone: 'Telefon raqam*',
    contactMsg: 'Xabaringiz...',

    // Blog
    blogTitle: 'Sayohat va Lager Blogi',
    blogDesc:
      'Sayohatni sevuvchilar uchun qiziqarli hikoyalar, foydali maslahatlar va lager hayoti haqida ko‘rsatmalar. Tabiatga yaqin bo‘lish va sayohatlaringizni unutilmas qilish uchun o‘z bilimlaringizni boyiting!',
    blogPost:
      'Tabiatning Qiziqarli Jihatlari: Sarg‘aygan Amazon O‘rmonlari Haqida Qiziqarli Faktlar',
    blogDate: 'Payshanba, 2024-yil 8-yanvar',

    // Mahsulot sahifasi
    prodTitle: 'Katta va Qulay Sayohat Chodiri',
    prodF1: 'Yuqori sifatli materiallar:',
    prodD1:
      'Ushbu chodir suvga chidamli va bardoshli materiallardan ishlab chiqarilgan bo‘lib, u sizni yomg‘irli va shamolli ob-havoda ishonchli himoya qiladi.',
    prodF2: 'Keng ichki hajm:',
    prodD2:
      'Ichki hajmi katta bo‘lib, bir nechta odam yoki oilangiz uchun yetarli joy taqdim etadi. Yotish, dam olish va jihozlaringizni joylashtirish uchun qulay.',
    prodF3: 'Oson o‘rnatish:',
    prodD3:
      'Chodirni tez va oson o‘rnatish mumkin, bu uni tajribali sayohatchilar ham, yangi boshlovchilar uchun ham ideal qiladi. Yig‘ishtirish ham oddiy va ixchamdir, bu uni olib yurishni osonlashtiradi.',
    addToCart: 'Savatchaga qo‘shish',
    prodVideo: 'Mahsulot Videosi va Xususiyatlari',

    // Savat sahifasi
    cartTitle: 'Sizning savatingiz',
    cartEmpty: 'Savatingiz bo‘sh',
    cartStart: 'Xarid qilishni boshlash',
    summary: 'Buyurtma xulosasi',
    subtotal: 'Oraliq jami',
    discount: 'Chegirma (-20%)',
    promoRow: 'Promo kod (-{p}%)',
    total: 'Umumiy',
    promoPlaceholder: 'Promo code qo‘shing',
    promoCheck: 'Tekshirish',
    promoRemove: 'Olib tashlash',
    promoOk: 'Promo kod qabul qilindi: qo‘shimcha -{p}% chegirma!',
    promoBad: 'Bunday promo kod topilmadi',
    promoEmpty: 'Promo kodni kiriting',
    order: 'Buyurtma berish',
    modalTitle1: 'Buyurtma Berish Ma’lumotlarini',
    modalTitle2: 'Kiriting',
    fullName: 'Ism va Familiya',
    fullNamePh: 'To‘liq ism va familiyangizni kiriting',
    phone: 'Telefon raqam',
    phonePh: 'Telefon raqamingizni kiriting',
    address: 'Manzil',
    addressPh: 'Manzilingizni kiriting',
    message: 'Xabar',
    messagePh: 'Qo‘shimcha ma’lumot yoki talablaringizni yozing',
    submit: 'Yuborish',
    // Telegramga ketadigan xabar
    tgNew: 'Yangi buyurtma',
    tgName: 'Ism',
    tgPhone: 'Telefon',
    tgAddress: 'Manzil',
    tgMessage: 'Xabar',
    tgPromo: 'Promo kod',
    // Buyurtmani yuborish natijasi
    orderSending: 'Yuborilmoqda...',
    orderOkTitle: 'Buyurtmangiz qabul qilindi!',
    orderOkText: 'Tez orada operatorimiz siz bilan bog‘lanadi.',
    orderOkNumber: 'Buyurtma raqami',
    orderOkClose: 'Yopish',
    orderErr: 'Buyurtmani yuborib bo‘lmadi. Iltimos, qayta urinib ko‘ring.',
    orderErrNet: 'Internet bilan aloqa yo‘q. Ulanishni tekshirib, qayta urinib ko‘ring.',
    orderErrPhone: 'Telefon raqami noto‘g‘ri. Masalan: +998 90 123 45 67',
  },

  /* ===================== РУССКИЙ ===================== */
  ru: {
    bannerText: 'Зарегистрируйтесь и получите скидку 20% на первый заказ.',
    bannerLink: 'Зарегистрироваться',
    navHome: 'Главная',
    navProducts: 'Товары',
    navContact: 'Контакты',
    navBlog: 'Блог',
    searchPlaceholder: 'Поиск товаров...',
    themeToDark: 'Тёмная тема',
    themeToLight: 'Светлая тема',

    heroTitle: 'Откройте для себя приключения с отличным снаряжением',
    heroDesc:
      'Откройте для себя наше снаряжение для активного отдыха на природе. От качественных палаток до удобных предметов для лагеря — всё, чтобы сделать ваше путешествие лучше.',
    heroBuy: 'Купить',
    heroBrands: 'Международных брендов',
    heroProducts: 'Качественных товаров',
    heroClients: 'Довольных клиентов',

    catTitle: 'Категории и товары',
    catTents: 'Палатки',
    catFurniture: 'Мебель',
    catKitchen: 'Кухонные принадлежности',
    catBags: 'Спальные мешки',

    p1: 'Палатка',
    p2: 'Складное кресло',
    p3: 'Удобное походное кресло',
    p4: 'Спальный мешок',
    p5: 'Переносной кухонный стол',
    p6: 'Большая палатка',
    p7: 'Вместительная сумка',
    p8: 'Печь для лагеря',
    viewAll: 'Смотреть все',
    toast: 'Товар добавлен в корзину ✓',

    faqTitle: 'Часто задаваемые вопросы',
    faqQ1: 'Как заказать товары?',
    faqA1:
      'Добавьте выбранный товар в корзину и продолжите оформление заказа.',
    faqPay: 'Какие способы оплаты?',

    accSub: 'Нажмите, чтобы узнать подробнее',
    accQ1: 'Какие способы оплаты?',
    accA1:
      'Вы можете оплатить заказ наличными, через Click, Payme или банковской картой (Uzcard / Humo).',
    accQ2: 'Сколько занимает доставка?',
    accA2:
      'Обычно доставка занимает 1–3 рабочих дня. В регионы отправляем почтой или курьерской службой.',
    accQ3: 'Можно ли обменять или вернуть товар?',
    accA3:
      'Да, если товар не использовался и сохранил первоначальный вид, его можно вернуть или обменять в течение 7 дней с момента получения.',
    accQ4: 'Есть ли гарантия на палатки и снаряжение?',
    accA4:
      'Всё основное снаряжение проходит проверку качества и поставляется с гарантией от производственных дефектов.',

    reviewsTitle: 'Наши довольные клиенты',
    review1:
      'Качество и стиль снаряжения, купленного в Shop.co, меня впечатлили. От повседневного использования до особых случаев — всё на высшем уровне!',
    review2:
      'Было трудно найти снаряжение под мой стиль, но после знакомства с Shop.co я нашёл всё необходимое в одном месте. Отличный выбор!',
    review3:
      'Искал новое и необычное снаряжение и нашёл Shop.co. Их ассортимент разнообразный и актуальный.',

    fCompany: 'КОМПАНИЯ',
    fAbout: 'О нас',
    fFeatures: 'Возможности',
    fProcess: 'Как мы работаем',
    fCareer: 'Карьера',
    fHelp: 'ПОМОЩЬ',
    fSupport: 'Поддержка клиентов',
    fDelivery: 'Детали доставки',
    fTerms: 'Условия использования',
    fPrivacy: 'Политика конфиденциальности',
    fQuestions: 'ВОПРОСЫ',
    fAccount: 'Аккаунт',
    fManageDelivery: 'Управление доставкой',
    fOrders: 'Заказы',
    fPayments: 'Платежи',
    fResources: 'РЕСУРСЫ',
    fEbooks: 'Бесплатные e-книги',
    fGuides: 'Руководства по программированию',
    fHowTo: 'Как пользоваться - Блог',
    fYoutube: 'Плейлист на YouTube',
    fRights: 'Shop.co © 2000-2023, Все права защищены',

    contactHero: 'Свяжитесь с нами',
    contactTitle1: 'Давайте',
    contactTitle2: 'поговорим',
    contactDesc1: 'Вопросы, отзывы или предложения?',
    contactDesc2: 'Заполните форму, и мы скоро свяжемся с вами.',
    contactName: 'Имя',
    contactLast: 'Фамилия*',
    contactEmail: 'Email*',
    contactPhone: 'Номер телефона*',
    contactMsg: 'Ваше сообщение...',

    blogTitle: 'Блог о путешествиях и кемпинге',
    blogDesc:
      'Интересные истории, полезные советы и руководства о жизни в лагере для любителей путешествий. Обогатите свои знания, чтобы быть ближе к природе и сделать поездки незабываемыми!',
    blogPost:
      'Удивительные стороны природы: интересные факты о пожелтевших лесах Амазонки',
    blogDate: 'Четверг, 8 января 2024 г.',

    prodTitle: 'Большая и удобная туристическая палатка',
    prodF1: 'Качественные материалы:',
    prodD1:
      'Эта палатка изготовлена из водостойких и прочных материалов и надёжно защитит вас в дождь и ветер.',
    prodF2: 'Просторный салон:',
    prodD2:
      'Большой внутренний объём вмещает несколько человек или вашу семью. Удобно для сна, отдыха и размещения вещей.',
    prodF3: 'Лёгкая установка:',
    prodD3:
      'Палатку можно быстро и легко поставить — она идеальна как для опытных путешественников, так и для новичков. Складывается просто и компактно, поэтому её удобно носить с собой.',
    addToCart: 'Добавить в корзину',
    prodVideo: 'Видео и характеристики товара',

    cartTitle: 'Ваша корзина',
    cartEmpty: 'Ваша корзина пуста',
    cartStart: 'Начать покупки',
    summary: 'Итоги заказа',
    subtotal: 'Промежуточный итог',
    discount: 'Скидка (-20%)',
    promoRow: 'Промокод (-{p}%)',
    total: 'Итого',
    promoPlaceholder: 'Введите промокод',
    promoCheck: 'Проверить',
    promoRemove: 'Убрать',
    promoOk: 'Промокод принят: дополнительная скидка -{p}%!',
    promoBad: 'Такой промокод не найден',
    promoEmpty: 'Введите промокод',
    order: 'Оформить заказ',
    modalTitle1: 'Введите данные',
    modalTitle2: 'для оформления заказа',
    fullName: 'Имя и фамилия',
    fullNamePh: 'Введите полное имя и фамилию',
    phone: 'Номер телефона',
    phonePh: 'Введите номер телефона',
    address: 'Адрес',
    addressPh: 'Введите ваш адрес',
    message: 'Сообщение',
    messagePh: 'Напишите дополнительную информацию или пожелания',
    submit: 'Отправить',
    tgNew: 'Новый заказ',
    tgName: 'Имя',
    tgPhone: 'Телефон',
    tgAddress: 'Адрес',
    tgMessage: 'Сообщение',
    tgPromo: 'Промокод',
    // Результат отправки заказа
    orderSending: 'Отправка...',
    orderOkTitle: 'Ваш заказ принят!',
    orderOkText: 'Наш оператор свяжется с вами в ближайшее время.',
    orderOkNumber: 'Номер заказа',
    orderOkClose: 'Закрыть',
    orderErr: 'Не удалось отправить заказ. Пожалуйста, попробуйте ещё раз.',
    orderErrNet: 'Нет соединения с интернетом. Проверьте подключение и попробуйте ещё раз.',
    orderErrPhone: 'Неверный номер телефона. Например: +998 90 123 45 67',
  },

  /* ===================== ENGLISH ===================== */
  en: {
    bannerText: 'Sign up and get 20% off your first order.',
    bannerLink: 'Sign Up Now',
    navHome: 'Home',
    navProducts: 'Products',
    navContact: 'Contact',
    navBlog: 'Blog',
    searchPlaceholder: 'Search for products...',
    themeToDark: 'Dark mode',
    themeToLight: 'Light mode',

    heroTitle: 'Discover adventures with great gear',
    heroDesc:
      'Explore our outdoor equipment made for adventure lovers. From high-quality tents to comfortable camping gear, everything to elevate your experience.',
    heroBuy: 'Shop now',
    heroBrands: 'International brands',
    heroProducts: 'High-quality products',
    heroClients: 'Happy customers',

    catTitle: 'Categories and Products',
    catTents: 'Tents',
    catFurniture: 'Furniture',
    catKitchen: 'Kitchen equipment',
    catBags: 'Sleeping bags',

    p1: 'Tent',
    p2: 'Folding chair',
    p3: 'Comfortable camp chair',
    p4: 'Sleeping bag',
    p5: 'Portable kitchen table',
    p6: 'Large tent',
    p7: 'Large capacity bag',
    p8: 'Camping stove',
    viewAll: 'View all',
    toast: 'Your item was added to the cart ✓',

    faqTitle: 'Frequently asked questions',
    faqQ1: 'How can I order products?',
    faqA1:
      'Add the product you chose to the cart and continue with the checkout process.',
    faqPay: 'What are the payment methods?',

    accSub: 'Click for more details',
    accQ1: 'What are the payment methods?',
    accA1:
      'You can pay for orders with cash, Click, Payme or a bank card (Uzcard / Humo).',
    accQ2: 'How long does delivery take?',
    accA2:
      'Delivery usually takes 1–3 business days. Orders to the regions are sent by post or courier service.',
    accQ3: 'Can I exchange or return a product?',
    accA3:
      'Yes, if the product is unused and in its original condition, it can be returned or exchanged within 7 days of receiving it.',
    accQ4: 'Is there a warranty on tents and camping gear?',
    accA4:
      'All main equipment passes quality control and comes with a warranty against manufacturing defects.',

    reviewsTitle: 'Our happy customers',
    review1:
      'I was amazed by the quality and style of the gear I got from Shop.co. From everyday use to special occasions, everything is top-notch!',
    review2:
      'It was hard to find gear that suits my style, but after discovering Shop.co I found everything I needed in one place. Their selection is great!',
    review3:
      'While looking for new and unique gear I found Shop.co. Their range is diverse and up to date.',

    fCompany: 'COMPANY',
    fAbout: 'About us',
    fFeatures: 'Features',
    fProcess: 'How it works',
    fCareer: 'Careers',
    fHelp: 'HELP',
    fSupport: 'Customer support',
    fDelivery: 'Delivery details',
    fTerms: 'Terms & conditions',
    fPrivacy: 'Privacy policy',
    fQuestions: 'FAQ',
    fAccount: 'Account',
    fManageDelivery: 'Manage deliveries',
    fOrders: 'Orders',
    fPayments: 'Payments',
    fResources: 'RESOURCES',
    fEbooks: 'Free e-books',
    fGuides: 'Development guides',
    fHowTo: 'How to use - Blog',
    fYoutube: 'YouTube playlist',
    fRights: 'Shop.co © 2000-2023, All Rights Reserved',

    contactHero: 'Contact us',
    contactTitle1: 'Let’s talk',
    contactTitle2: 'to each other',
    contactDesc1: 'Questions, comments or suggestions?',
    contactDesc2: 'Fill in the form and we will get back to you soon.',
    contactName: 'Name',
    contactLast: 'Last name*',
    contactEmail: 'Email*',
    contactPhone: 'Phone number*',
    contactMsg: 'Your message...',

    blogTitle: 'Travel and Camping Blog',
    blogDesc:
      'Interesting stories, useful tips and camp life guides for travel lovers. Expand your knowledge to stay close to nature and make your trips unforgettable!',
    blogPost:
      'Fascinating Sides of Nature: Interesting Facts About the Yellowing Amazon Forests',
    blogDate: 'Thursday, January 8, 2024',

    prodTitle: 'Large and Comfortable Travel Tent',
    prodF1: 'High-quality materials:',
    prodD1:
      'This tent is made of water-resistant and durable materials and protects you reliably in rainy and windy weather.',
    prodF2: 'Spacious interior:',
    prodD2:
      'The large interior gives enough room for several people or your family. Comfortable for sleeping, resting and storing your gear.',
    prodF3: 'Easy setup:',
    prodD3:
      'The tent can be set up quickly and easily, making it ideal for both experienced travelers and beginners. Packing it away is simple and compact, which makes it easy to carry.',
    addToCart: 'Add to Cart',
    prodVideo: 'Product Video and Features',

    cartTitle: 'Your cart',
    cartEmpty: 'Your cart is empty',
    cartStart: 'Start shopping',
    summary: 'Order summary',
    subtotal: 'Subtotal',
    discount: 'Discount (-20%)',
    promoRow: 'Promo code (-{p}%)',
    total: 'Total',
    promoPlaceholder: 'Add promo code',
    promoCheck: 'Apply',
    promoRemove: 'Remove',
    promoOk: 'Promo code applied: extra -{p}% off!',
    promoBad: 'This promo code was not found',
    promoEmpty: 'Enter a promo code',
    order: 'Place order',
    modalTitle1: 'Enter your details',
    modalTitle2: 'to place the order',
    fullName: 'Full name',
    fullNamePh: 'Enter your first and last name',
    phone: 'Phone number',
    phonePh: 'Enter your phone number',
    address: 'Address',
    addressPh: 'Enter your address',
    message: 'Message',
    messagePh: 'Write any additional information or requests',
    submit: 'Submit',
    tgNew: 'New order',
    tgName: 'Name',
    tgPhone: 'Phone',
    tgAddress: 'Address',
    tgMessage: 'Message',
    tgPromo: 'Promo code',
    // Order submission result
    orderSending: 'Sending...',
    orderOkTitle: 'Your order has been received!',
    orderOkText: 'Our operator will contact you shortly.',
    orderOkNumber: 'Order number',
    orderOkClose: 'Close',
    orderErr: 'Could not send your order. Please try again.',
    orderErrNet: 'No internet connection. Check your connection and try again.',
    orderErrPhone: 'The phone number looks wrong. Example: +998 90 123 45 67',
  },
};

export default translations;
