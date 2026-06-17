import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://yisacosmetics.com",
    defaultLocale: "es",
  },
  business: {
    name: "YISA Cosmetics",
    legalName: "YISA Cosmetics",
    logoText: "YISA",
    phone: "+34 711 25 35 52",
    whatsapp: "34711253552",
    address: "Envíos a toda España 🇪🇸",
    instagram: "yisacosmetics",
    hours: {
      es: "Pedidos por WhatsApp · Respuesta rápida",
      en: "WhatsApp orders · Fast reply",
    },
  },
  brand: {
    headingFont: "Fredoka",
    bodyFont: "Poppins",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Real is the new pretty 🌸",
      en: "Real is the new pretty 🌸",
    },
    title: {
      es: "Tu glow natural empieza aquí",
      en: "Your natural glow starts here",
    },
    subtitle: {
      es: "Cosmética y cuidado personal para pieles reales, sin filtros ni perfección. Aquí se viene a cuidarse, a brillar y a sentirse bien tal y como eres.",
      en: "Skincare and self-care for real skin — no filters, no perfection. This is where you come to care for yourself, glow and feel good just as you are.",
    },
    ctaText: {
      es: "Haz tu pedido",
      en: "Order now",
    },
    backgroundImage: "/hero.jpg",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Productos",
      en: "Products",
    },
    subtitle: {
      es: "Cositas bonitas para cuidarte y brillar desde dentro.",
      en: "Pretty little things to care for yourself and glow from within.",
    },
    items: [
      {
        name: { es: "Body Serum Antiestrías", en: "Anti-Stretch Mark Body Serum" },
        description: {
          es: "Sérum con ácido hialurónico, aceite de rosas y coco para difuminar estrías y nutrir tu piel.",
          en: "Serum with hyaluronic acid, rose and coconut oil to soften stretch marks and nourish your skin.",
        },
        price: "49 €",
        image: "/producto-1.jpg",
        slug: "body-serum-antiestrias",
      },
      {
        name: { es: "Gel de Ducha Moras", en: "Blackberry Shower Gel" },
        description: {
          es: "Gel de ducha de moras que te enamora cada día un poco más. Aroma dulce y piel suavísima.",
          en: "Blackberry shower gel you fall for a little more every day. Sweet scent and ultra-soft skin.",
        },
        price: "42 €",
        image: "/producto-2.jpg",
        slug: "gel-ducha-moras",
      },
      {
        name: { es: "Blackberry Box", en: "Blackberry Box" },
        description: {
          es: "El set completo de Moras: gel, crema, vela, mascarilla y más para un ritual de mimos total.",
          en: "The full Blackberry set: gel, cream, candle, face mask and more for a complete pampering ritual.",
        },
        price: "95 €",
        image: "/producto-3.jpg",
        slug: "blackberry-box",
      },
      {
        name: { es: "Pack Ambientadores", en: "Air Freshener Pack" },
        description: {
          es: "Dúo de ambientadores con fragancia natural de fresa nata y melón para perfumar tu rincón favorito.",
          en: "A duo of natural-fragrance air fresheners, strawberry cream and melon, to perfume your favorite corner.",
        },
        price: "45 €",
        image: "/producto-4.jpg",
        slug: "pack-ambientadores",
      },
      {
        name: { es: "Sun Stick SPF 50", en: "Sun Stick SPF 50" },
        description: {
          es: "Pack de tres sticks solares SPF 50 — coco, tropical y sandía — para cuidar tu piel con buen rollo.",
          en: "Pack of three SPF 50 sun sticks — coconut, tropical and watermelon — sun care with good vibes.",
        },
        price: "59 €",
        image: "/producto-5.jpg",
        slug: "sun-stick-spf50",
      },
      {
        name: { es: "Body Lotion Twister", en: "Twister Body Lotion" },
        description: {
          es: "Loción corporal dual gel + crema con vitamina C y ácido hialurónico. Hidrata y nutre con aroma a fresa.",
          en: "Dual gel + cream body lotion with vitamin C and hyaluronic acid. Hydrates and nourishes with a strawberry scent.",
        },
        price: "47 €",
        image: "/producto-6.jpg",
        slug: "body-lotion-twister",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Nuestra historia",
      en: "Our story",
    },
    title: {
      es: "Belleza real, sin filtros",
      en: "Real beauty, no filters",
    },
    body: {
      es: [
        "YISA Cosmetics nació de una idea sencilla: cuidarse tiene que ser bonito, divertido y para pieles reales. Sin filtros, sin perfección imposible, solo productos que te hacen sentir bien tal y como eres.",
        "Seleccionamos cosmética y cuidado personal con glow natural para que formes parte de algo bonito desde dentro. Brilla a tu manera, mímate cada día y disfruta del ritual. Envíos a toda España con todo el cariño.",
      ],
      en: [
        "YISA Cosmetics was born from a simple idea: taking care of yourself should be pretty, fun and made for real skin. No filters, no impossible perfection — just products that make you feel good exactly as you are.",
        "We curate skincare and self-care with natural glow so you can be part of something beautiful from within. Shine your own way, treat yourself every day and enjoy the ritual. Shipping across Spain with all our love.",
      ],
    },
    highlights: [
      { value: "100%", label: { es: "Cruelty free", en: "Cruelty free" } },
      { value: "España", label: { es: "Envíos a todo el país", en: "Nationwide shipping" } },
      { value: "30 €+", label: { es: "Envío gratis", en: "Free shipping" } },
    ],
    image: "/logo.jpg",
  },
  contact: {
    title: {
      es: "Haz tu pedido",
      en: "Place your order",
    },
    subtitle: {
      es: "Escríbenos por WhatsApp y te respondemos enseguida. Envíos a toda España: 4,50 € o gratis desde 30 €.",
      en: "Message us on WhatsApp and we'll reply right away. Shipping across Spain: €4.50, or free from €30.",
    },
    whatsappMessage: {
      es: "¡Hola YISA! Quiero hacer un pedido 💖",
      en: "Hi YISA! I'd like to place an order 💖",
    },
  },
  seo: {
    title: {
      es: "YISA Cosmetics — Cosmética y cuidado personal con glow natural",
      en: "YISA Cosmetics — Skincare & self-care with natural glow",
    },
    description: {
      es: "Cosmética y cuidado personal para pieles reales. Glow natural, productos cruelty free y envíos a toda España. Haz tu pedido por WhatsApp.",
      en: "Skincare and self-care for real skin. Natural glow, cruelty-free products and shipping across Spain. Order via WhatsApp.",
    },
    keywords: [
      "cosmética",
      "cuidado personal",
      "skincare",
      "glow natural",
      "cruelty free",
      "envíos españa",
      "yisa cosmetics",
    ],
    ogImage: "/hero.jpg",
  },
};
