// All on-page text in both languages. The Spanish is written for Latin American brands and readers
// in Day's own voice (Colombian, tú with brands), not translated word for word.
export type Lang = "en" | "es";

export const copy = {
  en: {
    home: "/",
    switchTo: { href: "/es", label: "ES", aria: "Ver la página en español" },
    nav: { aria: "Main navigation", portfolio: "Portfolio", about: "About", cta: "Work with me" },
    role: "Content creator for beauty brands and local business",
    heroVideo: "Dayana showing her copper hair by a lake in autumn",
    about: {
      photo: "Dayana among the red rocks of southern Utah",
      // TikTok and Instagram added together. Views: TikTok 1M (Nov 11 – Dec 8, 2026) + Instagram 583K (Nov 9 – Dec 9).
      // Followers: TikTok 11.5K + Instagram 4.3K, December 2026. Update the numbers and the month together.
      stats: { period: "TikTok + Instagram · Dec 2026", items: [["1.5M+", "Views in 30 days"], ["15K+", "Followers"]] as const },
      eyebrow: "About me",
      title: "Hi, brands!",
      lede: "UGC for beauty and haircare brands.",
      points: [
        "I make short videos for your brand’s TikTok, Instagram and ads. I show how your product works from start to finish, so people see the result before they buy. They look like normal posts, not ads, and you can still run them as ads.",
        "I can film in English or Spanish, so you can reach Latino customers in the US and Latin America with the same creator.",
        "Hair is where I’m strongest. I’ve dyed my own curly hair copper for over ten years, so hair color and styling tools look natural in my hands."
      ],
      cta: "Let’s work together"
    },
    brands: {
      eyebrow: "Selected collaborations",
      title: "Brands I’ve worked with",
      more: "More brands I’ve created videos for",
      note: "Logos belong to their owners and identify past collaborations.",
      kindEyebrow: "Kind words from brands",
      kindTitle: "What are brands saying about my work?",
      kindAria: "Feedback from brands",
      kindPrev: "Previous feedback",
      kindNext: "Next feedback",
      kindShow: (brand: string) => `Show feedback from ${brand}`,
      kindSlide: (i: number, n: number) => `${i} of ${n}`
    },
    work: {
      eyebrow: "Selected work",
      title: "Portfolio",
      filtersAria: "Filter films by subject",
      filters: ["Scripted UGC", "Creative and Playful"],
      groups: { "Scripted UGC": "Scripted UGC", Playful: "Creative and Playful" } as Record<string, string>,
      railAria: "Portfolio films",
      prev: "Previous films",
      next: "Next films",
      viewAll: (n: number) => `View all ${n} films`,
      back: "Back to carousel",
      views: (v: string) => `${v} views`,
      play: (title: string, subject: string) => `Play ${title}, ${subject}`,
      failed: "Playback unavailable. Tap to retry."
    },
    contact: {
      photo: "Dayana in a white shirt in front of a sandstone arch in Arches National Park",
      eyebrow: "Get in touch",
      mark: "Let’s create content",
      rest: " that brings your brand’s story to life."
    }
  },
  es: {
    home: "/es",
    switchTo: { href: "/", label: "EN", aria: "View this page in English" },
    nav: { aria: "Navegación principal", portfolio: "Portafolio", about: "Sobre mí", cta: "Colaboremos" },
    role: "Creadora de contenido para marcas de belleza y negocios locales",
    heroVideo: "Dayana luciendo su cabello cobrizo junto a un lago en otoño",
    about: {
      photo: "Dayana entre las rocas rojas del sur de Utah",
      stats: { period: "TikTok + Instagram · dic 2026", items: [["1,5M+", "Vistas en 30 días"], ["15K+", "Seguidores"]] as const },
      eyebrow: "Sobre mí",
      title: "¡Hola, marcas!",
      lede: "UGC para marcas de belleza y cuidado del cabello.",
      points: [
        "Hago videos cortos para el TikTok, el Instagram y los anuncios de tu marca. Muestro cómo funciona tu producto de principio a fin, para que la gente vea el resultado antes de comprar. Se ven como publicaciones normales, no como anuncios, y aun así puedes usarlos como anuncios.",
        "Puedo grabar en español o en inglés, así llegas al público latino en Estados Unidos y en Latinoamérica con la misma creadora.",
        "Donde más me luzco es en cabello. Llevo más de diez años tiñendo de cobrizo mi propio pelo rizado, así que los tintes y las herramientas de peinado se ven naturales en mis manos."
      ],
      cta: "Trabajemos juntos"
    },
    brands: {
      eyebrow: "Colaboraciones",
      title: "Marcas con las que he trabajado",
      more: "Otras marcas para las que he creado videos",
      note: "Los logos pertenecen a sus marcas y corresponden a colaboraciones anteriores.",
      kindEyebrow: "Lo que dicen las marcas",
      kindTitle: "¿Qué opinan las marcas de mi trabajo?",
      kindAria: "Comentarios de las marcas",
      kindPrev: "Comentario anterior",
      kindNext: "Siguiente comentario",
      kindShow: (brand: string) => `Ver el comentario de ${brand}`,
      kindSlide: (i: number, n: number) => `${i} de ${n}`
    },
    work: {
      eyebrow: "Mi trabajo",
      title: "Portafolio",
      filtersAria: "Filtrar videos por tema",
      filters: ["UGC con guion", "Creativo y divertido"],
      groups: { "Scripted UGC": "UGC con guion", Playful: "Creativo y divertido" } as Record<string, string>,
      railAria: "Videos del portafolio",
      prev: "Videos anteriores",
      next: "Más videos",
      viewAll: (n: number) => `Ver los ${n} videos`,
      back: "Volver al carrusel",
      views: (v: string) => `${v} vistas`,
      play: (title: string, subject: string) => `Reproducir ${title}, ${subject}`,
      failed: "No se pudo reproducir. Toca para intentarlo de nuevo."
    },
    contact: {
      photo: "Dayana con camisa blanca frente a un arco de roca en el Parque Nacional Arches",
      eyebrow: "Hablemos",
      mark: "Creemos contenido",
      rest: " que cuente la historia de tu marca."
    }
  }
};

// Spanish titles for films whose original title is in English. Spanish originals stay as they are.
export const esTitles: Record<string, string> = {
  "Libre Berry Crush fragrance": "Perfume Libre Berry Crush",
  "Styling with the 5-in-1 dryer": "Peinado con el secador 5 en 1",
  "Hair oil routine": "Rutina con aceite capilar",
  "Lip stain in natural light": "Tinta de labios con luz natural",
  "Eyewear try-on": "Probándome gafas",
  "Skin tint": "Skin tint",
  "Tinted sunscreen": "Protector solar con color",
  "Glossy lip look": "Labios con brillo",
  "Steam straightening": "Alisado con vapor",
  "Fashion haul": "Haul de moda",
  "Ring unboxing": "Abriendo mi anillo",
  "Target skincare find": "Mi hallazgo de skincare en Target",
  "Curls with the Curl Pro Plus": "Ondas con el Curl Pro Plus",
  "Scalp ampoule routine": "Rutina con ampolla para el cuero cabelludo",
  "Sunscreen favorite": "Mi protector solar favorito",
  "ACV detox jelly": "Gelatina detox de vinagre de manzana",
  "Makeup skin prep": "Preparo mi piel para el maquillaje",
  "At-home copper reveal": "Mi cobrizo hecho en casa",
  "Copper hairstyle": "Peinado cobrizo",
  "Everyday makeup routine": "Mi maquillaje de diario",
  "Copper hair dye": "Tinte cobrizo",
  "Copper shade reveal": "Así quedó el tono cobrizo",
  "HiColor result": "Resultado con HiColor",
  "Copper before & after": "Cobrizo: antes y después",
  "Changing my shade": "Cambiando de tono",
  "Postpartum color change": "Cambio de color después del parto",
  "Copper hairstyle tutorial": "Tutorial de peinado cobrizo",
  "Hair tutorial": "Tutorial de peinado",
  "Red rock portrait": "Entre rocas rojas",
  "Lakeside in autumn": "Junto al lago en otoño",
  "Halloween in Sandy": "Halloween en Sandy",
  "Answering copper-hair questions": "Respondiendo preguntas sobre el cobrizo",
  "Get ready with me": "Arréglate conmigo",
  "Copper tone glow": "Brillo cobrizo",
  "Ginger hair meme": "Meme de pelirroja",
  "Copper": "Cobre",
  "Copper hair color": "Color cobrizo",
  "Copper hair": "Cabello cobrizo",
  "Copper tones": "Tonos cobrizos",
  "Copper haircut": "Corte y color cobrizo",
  "Coppertone": "Tono cobre",
  "Cobrizo natural light edit": "Cobrizo con luz natural",
  "Copper tone": "Tono cobrizo",
  "Copper hair edit": "Edit cobrizo",
  "Copper head": "Toda cobriza",
  "Fall color": "Color de otoño"
};

export const esSubjects: Record<string, string> = {
  "Hair color": "Color de cabello",
  Beauty: "Belleza",
  Haircare: "Cuidado del cabello",
  "Local Utah": "Utah"
};
