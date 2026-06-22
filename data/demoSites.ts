export type DemoSlug = "bruma-cafe" | "norte-barber-studio" | "casa-oliva" | "luma-skin";

export type DemoComplexity = "short" | "medium" | "long";

export type DemoArchitecture =
  | "editorial"
  | "direct-service"
  | "premium-professional"
  | "catalog-products"
  | "simple-local";

export type DemoSection = {
  id: string;
  label: string;
  variant: string;
};

export type DemoVisualSystem = {
  styleName: string;
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
  typography: {
    heading: string;
    body: string;
  };
  spacing: "generoso" | "compacto" | "editorial" | "dinamico";
  borderRadius: "suave" | "marcado" | "premium" | "geometrico";
  imageStyle: "editorial" | "full-bleed" | "clinica" | "deportiva" | "artesanal" | "catalogo";
  buttonStyle: "solid" | "outline" | "brutalista" | "premium" | "minimalista";
};

export type DemoSite = {
  slug: DemoSlug;
  name: string;
  category: string;
  city: string;
  neighborhood: string;
  objetivoPrincipal: string;
  tipoDeLanding: string;
  architecture: DemoArchitecture;
  landingComplexity: DemoComplexity;
  publicoObjetivo: string;
  accionPrincipal: string;
  tonoDeMarca: string;
  seccionesActivas: DemoSection[];
  visualSystem: DemoVisualSystem;
  tagline: string;
  shortDescription: string;
  heroTitle: string;
  eyebrow: string;
  intro: string;
  proof: string;
  primaryCta: string;
  secondaryCta: string;
  benefitsTitle: string;
  servicesTitle: string;
  galleryTitle: string;
  galleryIntro: string;
  contactTitle: string;
  contactIntro: string;
  image: string;
  imageAlt: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  address: string;
  hours: string;
  layout: "warm-split" | "dark-editorial" | "quiet-center" | "visual-catalog";
  navItems: {
    label: string;
    href: string;
  }[];
  highlights: string[];
  services: {
    title: string;
    description: string;
    meta: string;
    price?: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  plans: {
    title: string;
    description: string;
    meta: string;
  }[];
  details: {
    label: string;
    value: string;
  }[];
  schedule: {
    day: string;
    time: string;
    focus: string;
  }[];
  testimonials: {
    quote: string;
    by: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  processTitle: string;
  process: string[];
  quote: string;
  quoteBy: string;
  gallery: string[];
};

export const demoSites: DemoSite[] = [
  {
    slug: "bruma-cafe",
    name: "Bruma Cafe",
    category: "Cafeteria / Bakery",
    city: "Buenos Aires",
    neighborhood: "Palermo Viejo",
    objetivoPrincipal:
      "Conseguir que una persona entienda el clima de Bruma, vea el menu y consulte por reserva o pedido.",
    tipoDeLanding: "short/medium editorial para cafeteria de autor",
    architecture: "editorial",
    landingComplexity: "medium",
    publicoObjetivo: "Vecinos, trabajadores remotos y grupos chicos que buscan cafe, brunch o merienda en Palermo.",
    accionPrincipal: "Ver menu",
    tonoDeMarca: "Cercana, sensorial y artesanal",
    tagline: "Cafe de especialidad, panaderia propia y brunch de temporada en Palermo Viejo.",
    shortDescription:
      "Un cafe de barrio con panaderia propia, platos simples y una comunicacion calida para reservas y pedidos.",
    heroTitle: "Cafe de especialidad para bajar un cambio.",
    eyebrow: "Palermo Viejo - desayunos, brunch y almuerzos",
    intro:
      "Pasteleria simple, cafe bien preparado y un espacio para quedarse.",
    proof:
      "Barra a la vista, mesas con luz natural y una carta corta para pasar rapido o bajar el ritmo.",
    primaryCta: "Ver carta",
    secondaryCta: "Conocer el espacio",
    benefitsTitle: "Una pausa con olor a cafe recien molido.",
    servicesTitle: "Menu destacado",
    galleryTitle: "El ritual de la casa.",
    galleryIntro:
      "La experiencia se apoya en producto fresco, rincones simples y una barra visible que hace sentir cercano cada pedido.",
    contactTitle: "Veni a desayunar, reservar o pedir para llevar.",
    contactIntro:
      "Escribinos por WhatsApp para ver el menu del dia, consultar disponibilidad o reservar una mesa chica.",
    image: "/images/demos/bruma-cafe.png",
    imageAlt: "Interior luminoso de cafeteria con mesa de madera, cafe y medialuna",
    phone: "+54 9 11 2846 7712",
    whatsapp: "https://wa.me/5491128467712?text=Hola%20Bruma%2C%20quiero%20ver%20el%20menu",
    instagram: "https://www.instagram.com/bruma.cafe.demo/",
    address: "Costa Rica 4682, Palermo",
    hours: "Lun a sab 8 a 20 - Dom 9 a 18",
    layout: "warm-split",
    visualSystem: {
      styleName: "Editorial calido",
      colors: {
        background: "#fff7ed",
        surface: "#fffcf7",
        primary: "#8a4b24",
        secondary: "#2c1a12",
        accent: "#6f7d48",
        text: "#2c1a12",
        muted: "#765642",
        border: "#e8c7a7",
      },
      typography: {
        heading: '"Georgia", "Times New Roman", serif',
        body: '"Inter", system-ui, sans-serif',
      },
      spacing: "editorial",
      borderRadius: "premium",
      imageStyle: "editorial",
      buttonStyle: "premium",
    },
    navItems: [
      { label: "Experiencia", href: "#experiencia" },
      { label: "Carta", href: "#carta" },
      { label: "Ritual", href: "#ritual" },
      { label: "Visita", href: "#visita" },
    ],
    seccionesActivas: [
      { id: "header", label: "Header editorial minimo", variant: "warm-minimal-header" },
      { id: "inicio", label: "Hero editorial asimetrico", variant: "asymmetric-cafe-hero" },
      { id: "experiencia", label: "Experiencia del lugar", variant: "editorial-place-story" },
      { id: "carta", label: "Carta breve", variant: "editorial-menu-list" },
      { id: "ritual", label: "Ritual y ambiente", variant: "sensory-cafe-composition" },
      { id: "visita", label: "Visita y cierre", variant: "warm-visit-footer" },
    ],
    highlights: ["Cafe de especialidad", "Panaderia propia", "Brunch de temporada"],
    services: [
      {
        title: "Espresso",
        description: "Corto, intenso y calibrado para abrir la pausa.",
        meta: "Cafe",
        price: "$2.800",
      },
      {
        title: "Flat white",
        description: "Leche texturizada, doble espresso y taza tibia.",
        meta: "Cafe con leche",
        price: "$3.900",
      },
      {
        title: "Cold brew",
        description: "Extraccion lenta, servido frio y sin apuro.",
        meta: "Frio",
        price: "$4.200",
      },
      {
        title: "Croissant de almendra",
        description: "Masa hojaldrada, crema de almendra y azucar suave.",
        meta: "Pasteleria",
        price: "$5.200",
      },
      {
        title: "Tostado de masa madre",
        description: "Pan de la casa, queso fundido y dorado parejo.",
        meta: "Salado",
        price: "$6.400",
      },
      {
        title: "Cookie de chocolate",
        description: "Chocolate semiamargo, centro humedo y sal marina.",
        meta: "Dulce",
        price: "$3.600",
      },
    ],
    benefits: [
      {
        title: "Carta corta y clara",
        description: "Desayunos, brunch y cafe para llevar estan ordenados para decidir rapido y sin vueltas.",
      },
      {
        title: "Marca de barrio",
        description: "La luz, la madera y la panaderia a la vista construyen una experiencia calida y cotidiana.",
      },
      {
        title: "Pedido directo",
        description: "El menu, la reserva y la consulta llegan al mismo canal para resolver en pocos mensajes.",
      },
    ],
    plans: [],
    details: [
      { label: "Ideal para", value: "Desayunos tranquilos, reuniones chicas y merienda" },
      { label: "Producto clave", value: "Blend de la casa y laminados de manteca" },
      { label: "Reserva", value: "Por WhatsApp, hasta 6 personas" },
    ],
    schedule: [],
    testimonials: [
      {
        quote: "El cafe sale parejo, la panaderia cambia cada semana y siempre hay una mesa tranquila.",
        by: "Cliente frecuente",
      },
      {
        quote: "Ideal para ir con notebook sin perder la sensacion de cafe de barrio.",
        by: "Resena local",
      },
    ],
    faqs: [],
    processTitle: "Como se vive Bruma",
    process: [
      "Entrar con olor a cafe recien molido y pan saliendo del horno.",
      "Elegir algo de carta corta, con ingredientes simples y bien tratados.",
      "Pedir para llevar o quedarse en una mesa cerca de la ventana.",
    ],
    quote:
      "Nos gusta que la experiencia sea amable: buena musica, platos cuidados y un equipo que mira los detalles sin invadir.",
    quoteBy: "Equipo de barra",
    gallery: ["Mesa de ventana", "Barra de espresso", "Panaderia del dia"],
  },
  {
    slug: "norte-barber-studio",
    name: "Norte Barber Studio",
    category: "Barberia",
    city: "Buenos Aires",
    neighborhood: "Colegiales",
    objetivoPrincipal:
      "Reducir friccion para que el visitante elija servicio y reserve turno por WhatsApp.",
    tipoDeLanding: "short compacta para contacto rapido",
    architecture: "direct-service",
    landingComplexity: "short",
    publicoObjetivo: "Hombres y clientes de barberia que priorizan corte prolijo, agenda clara y cercania.",
    accionPrincipal: "Agendar turno",
    tonoDeMarca: "Urbana, directa y con actitud",
    tagline: "Cortes, fades y barba con turno simple en Colegiales.",
    shortDescription:
      "Una barberia urbana y precisa, pensada para turnos rapidos, perfiles definidos y cuidado masculino actual.",
    heroTitle: "Cortes precisos. Turnos simples. Estilo sin vueltas.",
    eyebrow: "Turnos por WhatsApp - Colegiales",
    intro:
      "Corte, barba y terminacion con detalle. Agenda directa por WhatsApp.",
    proof:
      "Turnos de 30 a 60 minutos. Entras, definis el servicio y salis listo.",
    primaryCta: "Agendar turno",
    secondaryCta: "Ver servicios",
    benefitsTitle: "Un turno claro, sin espera ni improvisacion.",
    servicesTitle: "Servicios y precios",
    galleryTitle: "Cortes, herramientas y ritual de barberia.",
    galleryIntro:
      "La imagen de Norte se apoya en precision, contraste y detalles reales: silla, espejo, navaja y terminaciones limpias.",
    contactTitle: "Agenda tu proximo corte por WhatsApp.",
    contactIntro:
      "Elegis servicio, pasas disponibilidad y el equipo confirma el turno con horario y duracion estimada.",
    image: "/images/demos/norte-barber.png",
    imageAlt: "Interior moderno de barberia oscura con silla, espejo y herramientas",
    phone: "+54 9 11 3357 9044",
    whatsapp: "https://wa.me/5491133579044?text=Hola%20Norte%2C%20quiero%20reservar%20un%20turno",
    instagram: "https://www.instagram.com/norte.barber.demo/",
    address: "Virrey Loreto 2451, Colegiales",
    hours: "Mar a vie 10 a 20 - Sab 9 a 18",
    layout: "dark-editorial",
    visualSystem: {
      styleName: "Urbano oscuro compacto",
      colors: {
        background: "#11100f",
        surface: "#1c1a18",
        primary: "#f3b35c",
        secondary: "#f5f0e8",
        accent: "#b87936",
        text: "#f5f0e8",
        muted: "#b9aa98",
        border: "#3a332d",
      },
      typography: {
        heading: '"Arial Black", Impact, sans-serif',
        body: '"Inter", system-ui, sans-serif',
      },
      spacing: "compacto",
      borderRadius: "marcado",
      imageStyle: "full-bleed",
      buttonStyle: "brutalista",
    },
    navItems: [
      { label: "Servicios", href: "#servicios" },
      { label: "Cortes", href: "#cortes" },
      { label: "Estilos", href: "#cortes" },
      { label: "Reserva", href: "#reserva" },
    ],
    seccionesActivas: [
      { id: "inicio", label: "Hero full-bleed", variant: "dark-cover" },
      { id: "servicios", label: "Servicios y tiempos", variant: "compact-service-list" },
      { id: "cortes", label: "Cortes", variant: "dark-gallery-strip" },
      { id: "reserva", label: "Reserva y ubicacion", variant: "direct-booking-footer" },
    ],
    highlights: ["Corte clasico y fade", "Perfilado de barba", "Asesoria de estilo"],
    services: [
      {
        title: "Corte clasico",
        description: "Tijera, maquina y terminacion prolija para mantener forma sin complicarla.",
        meta: "40 min",
        price: "Desde $12.000",
      },
      {
        title: "Corte + barba",
        description: "Servicio completo: corte, perfilado, navaja y cierre con producto.",
        meta: "60 min",
        price: "Desde $18.000",
      },
      {
        title: "Perfilado de barba",
        description: "Lineas limpias, rebaje equilibrado y contorno marcado.",
        meta: "30 min",
        price: "Desde $8.500",
      },
      {
        title: "Arreglo premium",
        description: "Corte, barba, lavado, styling y detalle final para salir listo.",
        meta: "75 min",
        price: "Desde $22.000",
      },
    ],
    benefits: [
      {
        title: "Turno sin friccion",
        description: "Servicios, tiempos y ubicacion aparecen temprano para reservar sin preguntar lo basico.",
      },
      {
        title: "Estilo reconocible",
        description: "El tono oscuro, industrial y directo acompana una barberia urbana, no un salon generico.",
      },
      {
        title: "Confianza por metodo",
        description: "Antes de cortar se revisa forma, crecimiento y mantenimiento para que el resultado dure.",
      },
    ],
    plans: [],
    details: [
      { label: "Turnos", value: "Agenda por WhatsApp con confirmacion" },
      { label: "Especialidad", value: "Fades, crop, clasicos modernos y barbas" },
      { label: "Extras", value: "Lavado, styling y recomendacion de producto" },
    ],
    schedule: [],
    testimonials: [
      {
        quote: "Vengo cada tres semanas porque el corte mantiene la forma y no tengo que explicar todo de nuevo.",
        by: "Cliente de agenda fija",
      },
    ],
    faqs: [],
    processTitle: "Metodo de trabajo",
    process: [
      "Miramos remolinos, densidad y estilo cotidiano antes de definir el corte.",
      "Marcamos estructura, largos y terminaciones para que el resultado sea claro.",
      "Cerramos con producto justo y una indicacion simple para mantenerlo.",
    ],
    quote:
      "Un buen corte se reconoce dos semanas despues. Por eso preferimos precision, criterio y agenda ordenada.",
    quoteBy: "Norte Barber Studio",
    gallery: ["Fade", "Clasico", "Barba marcada", "Corte texturado"],
  },
  {
    slug: "casa-oliva",
    name: "Casa Oliva",
    category: "Deco / Bazar",
    city: "Buenos Aires",
    neighborhood: "Chacarita",
    objetivoPrincipal:
      "Hacer que la persona explore categorias, se inspire y consulte disponibilidad por WhatsApp o Instagram.",
    tipoDeLanding: "long visual exploratoria para tienda deco/bazar",
    architecture: "catalog-products",
    landingComplexity: "long",
    publicoObjetivo: "Personas que buscan objetos para vestir la casa, regalos, vajilla y piezas calidas con seleccion curada.",
    accionPrincipal: "Consultar productos",
    tonoDeMarca: "Visual, hogarena y curada",
    tagline: "Deco, bazar y objetos para armar rincones con calidez.",
    shortDescription:
      "Una tienda deco/bazar con categorias visuales, productos destacados e inspiracion por ambientes.",
    heroTitle: "Objetos calidos para mesas, rincones y casas con vida.",
    eyebrow: "Chacarita - deco, bazar y regalos",
    intro:
      "Casa Oliva reune vajilla, textiles, aromas y piezas deco elegidas para que comprar no sea recorrer un catalogo frio, sino imaginar como se siente cada ambiente.",
    proof:
      "Stock curado por temporada, consultas por WhatsApp e Instagram, retiro en tienda y envios a coordinar.",
    primaryCta: "Consultar por WhatsApp",
    secondaryCta: "Ver categorias",
    benefitsTitle: "Inspiracion por ambiente",
    servicesTitle: "Categorias para mirar",
    galleryTitle: "Ideas para armar casa.",
    galleryIntro:
      "La tienda se recorre por escenas: mesa, living, dormitorio y regalos listos para resolver.",
    contactTitle: "Consultanos stock, medidas o envios.",
    contactIntro:
      "Mandanos la pieza que te gusto, el ambiente que queres resolver o una foto del espacio. Te respondemos con opciones disponibles.",
    image: "/images/demos/casa-oliva.png",
    imageAlt: "Mesa de madera con vajilla, flores, textiles y objetos de decoracion",
    phone: "+54 9 11 6288 4410",
    whatsapp: "https://wa.me/5491162884410?text=Hola%20Casa%20Oliva%2C%20quiero%20consultar%20por%20productos",
    instagram: "https://www.instagram.com/casaoliva.demo/",
    address: "Charlone 924, Chacarita",
    hours: "Mar a sab 11 a 19 - Dom 11 a 15",
    layout: "visual-catalog",
    visualSystem: {
      styleName: "Catalogo calido y visual",
      colors: {
        background: "#fbf6ed",
        surface: "#fffdf8",
        primary: "#9b5f36",
        secondary: "#2f2a22",
        accent: "#6f7d52",
        text: "#2f2a22",
        muted: "#756a5d",
        border: "#dfcfb8",
      },
      typography: {
        heading: '"Georgia", "Times New Roman", serif',
        body: '"Avenir Next", "Inter", system-ui, sans-serif',
      },
      spacing: "editorial",
      borderRadius: "marcado",
      imageStyle: "catalogo",
      buttonStyle: "outline",
    },
    navItems: [
      { label: "Categorias", href: "#categorias" },
      { label: "Destacados", href: "#destacados" },
      { label: "Inspiracion", href: "#inspiracion" },
      { label: "Comprar", href: "#comprar" },
    ],
    seccionesActivas: [
      { id: "inicio", label: "Hero catalogo", variant: "catalog-editorial" },
      { id: "categorias", label: "Categorias visuales", variant: "large-category-panels" },
      { id: "destacados", label: "Productos destacados", variant: "product-shelf" },
      { id: "inspiracion", label: "Inspiracion por ambientes", variant: "room-moodboard" },
      { id: "comprar", label: "Compra social", variant: "whatsapp-instagram" },
      { id: "envios", label: "Ubicacion y envios", variant: "shipping-location" },
      { id: "contacto", label: "Cierre tienda", variant: "store-footer-cta" },
    ],
    highlights: ["Vajilla y mesa", "Textiles", "Aromas y regalos"],
    services: [
      {
        title: "Mesa",
        description: "Vajilla, individuales, tablas, copas y detalles para armar comidas con textura.",
        meta: "Vajilla y servir",
      },
      {
        title: "Casa",
        description: "Almohadones, mantas, floreros, canastos y objetos para sumar calidez sin recargar.",
        meta: "Deco y textiles",
      },
      {
        title: "Regalos",
        description: "Piezas chicas, sets armados y opciones listas para resolver un detalle con buen gusto.",
        meta: "Ideas listas",
      },
    ],
    benefits: [
      {
        title: "Mesa de domingo",
        description: "Vajilla clara, lino, madera y piezas que hacen que una comida simple se vea especial.",
      },
      {
        title: "Living sereno",
        description: "Textiles, canastos y objetos bajos para ordenar sin perder sensacion de hogar.",
      },
      {
        title: "Regalo cuidado",
        description: "Sets chicos con aroma, ceramica o textil para llegar con algo lindo y util.",
      },
    ],
    plans: [
      {
        title: "Set desayuno",
        description: "Taza, plato chico, individual y cuchara de madera para armar una mesa simple.",
        meta: "Producto destacado",
      },
      {
        title: "Manta nido",
        description: "Textil pesado y suave para sillon, cama o pie de cama con tono natural.",
        meta: "Textil",
      },
      {
        title: "Florero oliva",
        description: "Pieza ceramica irregular para ramas, flores secas o como objeto solo.",
        meta: "Deco",
      },
    ],
    details: [
      { label: "Compra", value: "Consulta por WhatsApp o Instagram con foto del producto" },
      { label: "Retiro", value: "Retiro en tienda a coordinar" },
      { label: "Envios", value: "CABA y zonas cercanas, segun pieza y disponibilidad" },
    ],
    schedule: [
      { day: "Tienda", time: "Mar a sab 11 a 19", focus: "Retiro, cambios y seleccion presencial" },
      { day: "Domingo", time: "11 a 15", focus: "Compras chicas y regalos" },
      { day: "Envios", time: "A coordinar", focus: "Segun zona, volumen y fragilidad" },
    ],
    testimonials: [
      {
        quote: "Me ayudaron a combinar piezas para una mesa sin que pareciera todo de la misma linea.",
        by: "Compra de vajilla",
      },
      {
        quote: "Mande foto del living y me pasaron opciones concretas, no veinte links sueltos.",
        by: "Asesoria por WhatsApp",
      },
    ],
    faqs: [
      {
        question: "Puedo consultar medidas?",
        answer: "Si. Se responden medidas, material, stock y fotos extra antes de coordinar compra.",
      },
      {
        question: "Hacen envios?",
        answer: "Si, a coordinar segun zona y tipo de pieza. Los objetos fragiles se preparan con cuidado.",
      },
      {
        question: "Arman regalos?",
        answer: "Si. Hay sets sugeridos y tambien se pueden combinar piezas segun presupuesto.",
      },
    ],
    processTitle: "Comprar sin perder el encanto",
    process: [
      "Elegis una categoria, producto o ambiente de referencia.",
      "Consultas stock, medidas y combinaciones por WhatsApp o Instagram.",
      "Coordinamos retiro, envio o reserva para pasar por la tienda.",
    ],
    quote:
      "Nos gusta mezclar textura, uso cotidiano y piezas con pequena imperfeccion: objetos que no decoran desde lejos, acompanan la casa.",
    quoteBy: "Casa Oliva",
    gallery: ["Mesa servida", "Rincon de living", "Regalos listos"],
  },
  {
    slug: "luma-skin",
    name: "Luma Skin",
    category: "Estetica / Spa",
    city: "Buenos Aires",
    neighborhood: "Belgrano",
    objetivoPrincipal:
      "Guiar a una persona desde la duda inicial hasta una evaluacion cuidada por WhatsApp.",
    tipoDeLanding: "medium premium para confianza y evaluacion",
    architecture: "premium-professional",
    landingComplexity: "medium",
    publicoObjetivo: "Personas que buscan tratamientos faciales personalizados, explicacion clara y un espacio tranquilo.",
    accionPrincipal: "Solicitar evaluacion",
    tonoDeMarca: "Profesional, empatica y cuidada",
    tagline: "Tratamientos faciales personalizados en un espacio calmo de Belgrano.",
    shortDescription:
      "Un estudio de estetica con diagnostico claro, tratamientos faciales y una experiencia serena desde el primer contacto.",
    heroTitle: "Estetica facial en Belgrano para cuidar tu piel con criterio y calma.",
    eyebrow: "Belgrano - cosmetologia, masajes y rituales faciales",
    intro:
      "Luma Skin combina evaluacion personalizada, aparatologia no invasiva y cosmetica profesional para acompanar procesos reales: piel mas luminosa, textura mas pareja y una rutina posible de sostener.",
    proof:
      "Primera consulta orientativa, cabinas privadas, protocolos suaves y seguimiento posterior por mensaje.",
    primaryCta: "Solicitar evaluacion",
    secondaryCta: "Ver tratamientos",
    benefitsTitle: "Cuidado profesional, claro y sin promesas exageradas.",
    servicesTitle: "Tratamientos destacados",
    galleryTitle: "Un espacio sereno para bajar el ritmo.",
    galleryIntro:
      "Luma transmite higiene, privacidad y confianza con una experiencia visual limpia, suave y centrada en el cuidado.",
    contactTitle: "Solicita una evaluacion y elegi el tratamiento adecuado.",
    contactIntro:
      "Escribinos que queres mejorar, si ya hiciste tratamientos y que horarios te sirven. Te orientamos con cuidado.",
    image: "/images/demos/luma-skin.png",
    imageAlt: "Cabina de estetica luminosa con camilla, productos y plantas",
    phone: "+54 9 11 4062 1185",
    whatsapp: "https://wa.me/5491140621185?text=Hola%20Luma%20Skin%2C%20quiero%20solicitar%20una%20evaluacion",
    instagram: "https://www.instagram.com/lumaskin.demo/",
    address: "Mendoza 1784, Belgrano",
    hours: "Lun a vie 10 a 19 - Sab 10 a 15",
    layout: "quiet-center",
    visualSystem: {
      styleName: "Premium limpio y calmo",
      colors: {
        background: "#f8f4ee",
        surface: "#ffffff",
        primary: "#8b7d69",
        secondary: "#2f2b27",
        accent: "#b98f86",
        text: "#2f2b27",
        muted: "#746b62",
        border: "#ded3c6",
      },
      typography: {
        heading: '"Didot", "Bodoni 72", Georgia, serif',
        body: '"Avenir Next", "Inter", system-ui, sans-serif',
      },
      spacing: "generoso",
      borderRadius: "suave",
      imageStyle: "clinica",
      buttonStyle: "minimalista",
    },
    navItems: [
      { label: "Tratamientos", href: "#tratamientos" },
      { label: "Proceso", href: "#experiencia" },
      { label: "Resenas", href: "#resenas" },
      { label: "Contacto", href: "#contacto" },
    ],
    seccionesActivas: [
      { id: "inicio", label: "Hero sereno", variant: "quiet-center" },
      { id: "tratamientos", label: "Tratamientos destacados", variant: "soft-treatment-cards" },
      { id: "beneficios", label: "Beneficios", variant: "calm-benefits" },
      { id: "experiencia", label: "Proceso", variant: "soft-process" },
      { id: "resenas", label: "Confianza", variant: "premium-quotes" },
      { id: "galeria", label: "Galeria del espacio", variant: "arched-gallery" },
      { id: "contacto", label: "Contacto", variant: "contact-grid" },
    ],
    highlights: ["Diagnostico de piel", "Faciales personalizados", "Masajes relajantes"],
    services: [
      {
        title: "Higiene facial profunda",
        description: "Limpieza, exfoliacion, extracciones cuidadas, mascara especifica y cierre hidratante.",
        meta: "75 min",
        price: "Evaluacion previa",
      },
      {
        title: "Luma Glow",
        description: "Protocolo luminosidad con activos antioxidantes, drenaje facial y masaje para piel apagada.",
        meta: "60 min",
        price: "Por diagnostico",
      },
      {
        title: "Masaje relax",
        description: "Maniobras suaves para cuello, hombros y rostro, ideal para bajar tension y mejorar descanso.",
        meta: "50 min",
        price: "Turno individual",
      },
    ],
    benefits: [
      {
        title: "Promesa prudente",
        description: "Cada tratamiento parte de una evaluacion simple, sin prometer cambios imposibles.",
      },
      {
        title: "Sensacion premium",
        description: "El espacio visual usa aire, calma y tonos suaves para transmitir higiene y bienestar.",
      },
      {
        title: "Contacto cuidado",
        description: "La consulta inicial ayuda a elegir tratamiento segun piel, rutina y objetivo.",
      },
    ],
    plans: [],
    details: [
      { label: "Primera visita", value: "Evaluacion y objetivo de tratamiento" },
      { label: "Cabinas", value: "Privadas, silenciosas y con agenda espaciada" },
      { label: "Seguimiento", value: "Indicaciones simples para casa" },
    ],
    schedule: [],
    testimonials: [
      {
        quote: "Me explicaron cada paso y sali con una rutina posible, no con una lista imposible de productos.",
        by: "Primera evaluacion",
      },
      {
        quote: "El espacio es tranquilo y el tratamiento se siente cuidado desde que entras.",
        by: "Tratamiento facial",
      },
    ],
    faqs: [
      {
        question: "Puedo reservar sin saber que tratamiento necesito?",
        answer: "Si. La evaluacion inicial ayuda a elegir el protocolo adecuado para tu piel y objetivo.",
      },
      {
        question: "Los tratamientos prometen resultados inmediatos?",
        answer: "No se prometen cambios irreales. Se trabaja con diagnostico, constancia y seguimiento.",
      },
    ],
    processTitle: "Una rutina con criterio",
    process: [
      "Escuchamos que te preocupa y observamos el estado real de la piel.",
      "Elegimos un protocolo posible, sin promesas exageradas ni pasos innecesarios.",
      "Te llevas recomendaciones concretas para sostener los resultados.",
    ],
    quote:
      "La piel cambia mejor cuando el tratamiento se siente cuidado, claro y posible de mantener.",
    quoteBy: "Luma Skin",
    gallery: ["Cabina calma", "Activos profesionales", "Ritual facial"],
  },
];

export function getDemoSite(slug: string) {
  const normalizedSlug = slug === "norte-barber" ? "norte-barber-studio" : slug;

  return demoSites.find((site) => site.slug === normalizedSlug);
}

export function getDemoPath(site: DemoSite) {
  return `/${site.slug}`;
}
