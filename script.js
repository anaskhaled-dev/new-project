// ===== ١. بيانات المنتجات =====
const products = [
  {
    img: "images/juice-strawberry.png",
    price: 15,
    c1: "#d7193a",
    c2: "#7e0a1f",
    name: { ar: "عصير فراولة", en: "Strawberry Juice" },
    desc: {
      ar: "فراولة طازجة مخفوقة مع الحليب والثلج، حلاوة طبيعية بدون سكر مضاف.",
      en: "Fresh strawberries blended with milk and ice. Naturally sweet, no added sugar.",
    },
  },
  {
    img: "images/juice-orange.png",
    price: 12,
    c1: "#f68b1f",
    c2: "#a34700",
    name: { ar: "عصير برتقال", en: "Orange Juice" },
    desc: {
      ar: "برتقال معصور لحظة طلبك، مليان فيتامين C وانتعاش.",
      en: "Oranges squeezed the moment you order. Packed with vitamin C and freshness.",
    },
  },
  {
    img: "images/juice-mango.png",
    price: 16,
    c1: "#f2b100",
    c2: "#a36500",
    name: { ar: "عصير مانجو", en: "Mango Juice" },
    desc: {
      ar: "مانجو ناضج وكثيف القوام، طعم استوائي في كل رشفة.",
      en: "Ripe, thick mango with a tropical taste in every sip.",
    },
  },
  {
    img: "images/juice-kiwi.png",
    price: 17,
    c1: "#7cb342",
    c2: "#33691e",
    name: { ar: "عصير كيوي", en: "Kiwi Juice" },
    desc: {
      ar: "كيوي ونعناع بطعم منعش وخفيف، مثالي لأيام الصيف.",
      en: "Kiwi and mint, light and refreshing. Perfect for summer days.",
    },
  },
];

// ===== ٢. النصوص باللغتين =====
const texts = {
  ar: {
    logo: "فريش",
    navMenu: "القائمة",
    navAbout: "من نحن",
    navContact: "تواصل",
    cta: "اطلب الآن",
    productsTitle: "عصائرنا",
    footer: "© 2026 فريش، عصير طازج كل يوم",
    currency: "ر.س",
    langBtn: "EN",
    pageTitle: "فريش | عصائر طازجة",
  },
  en: {
    logo: "Fresh",
    navMenu: "Menu",
    navAbout: "About",
    navContact: "Contact",
    cta: "Order Now",
    productsTitle: "Our Juices",
    footer: "© 2026 Fresh, freshly squeezed every day",
    currency: "SAR",
    langBtn: "عربي",
    pageTitle: "Fresh | Fresh Juices",
  },
};

// ===== ٣. أوقات الحركة (لازم تطابق الـ CSS) =====
const OUT_TIME = 450; // مدة خروج الكوب
const IN_TIME = 1050; // مدة دخول الكوب والنص والسعر

// ===== ٤. الحالة =====
let lang = "ar";
let current = 0;
let busy = false; // يمنع التبديل وفيه حركة شغالة

// ===== ٥. العناصر =====
const root = document.documentElement;
const hero = document.getElementById("hero");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const heroImg = document.getElementById("heroImg");
const heroPrice = document.getElementById("heroPrice");
const productsGrid = document.getElementById("productsGrid");
const dotsBox = document.getElementById("dots");
const langBtn = document.getElementById("langBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// نحمّل الصور مسبقًا عشان ما يصير تقطيع
products.forEach((p) => {
  new Image().src = p.img;
});

// ===== ٦. دوال مساعدة =====
function setColors(p) {
  root.style.setProperty("--c1", p.c1);
  root.style.setProperty("--c2", p.c2);
}

function fillHero(p) {
  heroImg.src = p.img;
  heroImg.alt = p.name[lang];
  heroTitle.textContent = p.name[lang];
  heroDesc.textContent = p.desc[lang];
  heroPrice.textContent = `${p.price} ${texts[lang].currency}`;
}

function renderCards() {
  productsGrid.innerHTML = products
    .map(
      (p, i) => `
      <article class="card ${i === current ? "active" : ""}" style="--card-color: ${p.c2}" data-index="${i}">
        <img src="${p.img}" alt="${p.name[lang]}" />
        <h3>${p.name[lang]}</h3>
        <span class="card-price">${p.price} ${texts[lang].currency}</span>
      </article>
    `,
    )
    .join("");
}

function renderDots() {
  dotsBox.innerHTML = products
    .map(
      (p, i) =>
        `<button class="dot ${i === current ? "active" : ""}" data-index="${i}" aria-label="${p.name[lang]}"></button>`,
    )
    .join("");
}

// نحدث العلامة "active" بدون ما نعيد بناء كل شي (أنعم)
function updateActive() {
  productsGrid
    .querySelectorAll(".card")
    .forEach((card, i) => card.classList.toggle("active", i === current));
  dotsBox
    .querySelectorAll(".dot")
    .forEach((dot, i) => dot.classList.toggle("active", i === current));
}

// ===== ٧. الانتقال لعصير =====
// dir: 1 = التالي، -1 = السابق (يحدد من وين يطلع الكوب ومن وين يدخل)
function goTo(index, dir) {
  if (busy || index === current) return;
  busy = true;

  if (dir === undefined) dir = index > current ? 1 : -1;
  hero.style.setProperty("--dir", dir);

  current = index;
  const p = products[index];
  setColors(p);
  updateActive();

  // المرحلة ١: كل شي يطلع
  hero.classList.add("cup-out");

  setTimeout(() => {
    // المرحلة ٢: نبدل المحتوى وندخله
    fillHero(p);
    hero.classList.remove("cup-out");
    hero.classList.add("cup-in");

    setTimeout(() => {
      hero.classList.remove("cup-in");
      busy = false;
    }, IN_TIME);
  }, OUT_TIME);
}

function next() {
  goTo((current + 1) % products.length, 1);
}

function prev() {
  goTo((current - 1 + products.length) % products.length, -1);
}

// ===== ٨. التحكم =====
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);

dotsBox.addEventListener("click", (event) => {
  const dot = event.target.closest(".dot");
  if (dot) goTo(Number(dot.dataset.index));
});

productsGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  window.scrollTo({ top: 0, behavior: "smooth" });
  goTo(Number(card.dataset.index));
});

// أسهم الكيبورد (في العربي الاتجاه معكوس)
document.addEventListener("keydown", (event) => {
  const isRTL = lang === "ar";
  if (event.key === "ArrowRight") isRTL ? prev() : next();
  if (event.key === "ArrowLeft") isRTL ? next() : prev();
});

// السحب بالإصبع على الجوال
let touchStartX = null;

hero.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.touches[0].clientX;
  },
  { passive: true },
);

hero.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const diff = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(diff) < 50) return;
  const swipedLeft = diff < 0;
  swipedLeft !== (lang === "ar") ? next() : prev();
});

// ===== ٩. تحويل اللغة =====
function applyLanguage() {
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = texts[lang][el.dataset.i18n];
  });

  document.title = texts[lang].pageTitle;

  fillHero(products[current]);
  renderCards();
  renderDots();
}

function setLanguage(newLang, animate = true) {
  lang = newLang;

  if (!animate) {
    applyLanguage();
    return;
  }

  // نخفي، نبدل، نرجع
  document.body.classList.add("lang-fade");
  setTimeout(() => {
    applyLanguage();
    document.body.classList.remove("lang-fade");
  }, 250);
}

langBtn.addEventListener("click", () => {
  if (busy) return;
  setLanguage(lang === "ar" ? "en" : "ar");
});

// ===== ١٠. البداية =====
setColors(products[0]);
setLanguage("ar", false);
