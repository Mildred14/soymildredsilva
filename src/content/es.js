// Todo el texto en español del sitio. Las palabras entre ** ** se muestran en negritas.
const es = {
  lang: 'es',
  meta: {
    homeTitle: 'Mildred Silva — Desarrolladora web',
    projectsTitle: 'Mildred Silva — Todos los proyectos',
    description:
      'Mildred Silva, desarrolladora web en Jalisco, México. Sitios web para negocios a precio fijo: landing pages, sitios para negocio y portafolios.',
  },
  nav: {
    label: 'Principal',
    language: 'Idioma',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    links: [
      { href: '#services', text: 'Servicios' },
      { href: '#projects', text: 'Proyectos' },
      { href: '#packages', text: 'Paquetes' },
      { href: '#testimonials', text: 'Testimonios' },
      { href: '#about', text: 'Sobre mí' },
    ],
    talk: 'Hablemos',
    backHome: 'Volver al inicio',
  },
  hero: {
    title: 'TRANSFORMANDO IDEAS',
    subtitleStart: 'EN APPS QUE HARÁN CRECER TU ',
    subtitleAccent: 'NEGOCIO',
    intro:
      'Hola, soy Mildred Silva, ingeniera de software en Jalisco, México. Diseño y desarrollo sitios web fáciles de usar, hechos a la medida de tu negocio, desde la primera idea hasta el día del lanzamiento.',
    primary: 'Empecemos tu proyecto',
    secondary: 'Ver paquetes y precios',
    stats: [
      { label: 'años de experiencia', value: '+6' },
      { label: 'proyectos grandes', value: '6' },
      { label: 'empresas', value: '4' },
      { label: 'usuarios felices', value: '+750k' },
    ],
    beenTitle: 'dónde he trabajado ↓',
    been: {
      salesloft: 'Ingeniera de software Fullstack · Productos de integración de datos y analítica',
      michelada: 'Aprendiz · Consultora de desarrollo de software',
      roverpass: 'Ingeniera de software Jr. · Reservas de campamentos para RV',
      fountain: 'Ingeniera de software · Desarrollo una app para empresas que contratan de forma masiva cada año',
    },
  },
  services: {
    title: ['LO QUE PUEDO', 'CREAR PARA TI'],
    intro: 'Desde la primera idea hasta el día del lanzamiento, me encargo de todo: diseño, código y publicación.',
    items: [
      {
        title: 'SITIOS WEB',
        text: 'Un sitio profesional para tu negocio y te trae clientes: landing pages, sitios para negocios y portafolios. Rápido, funciona en cualquier celular y es fácil de actualizar.',
      },
      {
        title: 'APLICACIONES WEB',
        text: 'Cuando necesitas más que información: reservas en línea, portales para clientes, dashboards y sistemas que te ahorran tiempo.',
      },
      {
        title: 'REDISEÑOS Y MEJORAS',
        text: '¿Tu sitio se ve viejo, carga lento o no funciona bien en celulares? Lo modernizo y corrijo lo que lo está frenando.',
      },
    ],
  },
  portfolio: {
    kicker: 'échale un vistazo a',
    title: 'MI PORTAFOLIO',
    seeAll: 'Ver todos los proyectos',
    seeProject: (name) => `Ver el proyecto de ${name}`,
    cards: {
      salesloft: 'Plataforma de flujo de ventas',
      fountain: 'Plataforma de contratación para empresas',
      'cremeria-lider': 'App web para cliente',
    },
  },
  process: {
    title: ['¿Cómo vamos a', 'trabajar juntos?'],
    steps: [
      { icon: 'idea', title: '1 · Llamada gratis (30 - 45 min)', text: 'Hablamos de tu negocio y de lo que tu sitio necesita hacer.' },
      { icon: 'doc', title: '2 · Propuesta en pocos días', text: 'Recibes por escrito una cotización y descripción detallada del proyecto.' },
      { icon: 'palette', title: '3 · Diseño que tú apruebas', text: 'Ves el diseño completo antes de empezarlo a programar, con 3 rondas de cambios.' },
      { icon: 'code', title: '4 · Lanzamiento + soporte', text: 'Publico tu sitio y corrijo cualquier problema durante 30 días después del lanzamiento.' },
    ],
  },
  packages: {
    kicker: 'SITIOS LISTOS PARA LANZAR',
    title: 'Paquetes claros, precios fijos',
    intro: 'Sin sorpresas: sabes qué recibes y cuánto cuesta antes de empezar. Elige uno de nuestros paquetes más populares.',
    deadline: 'Precios de lanzamiento hasta el 01 de febrero',
    offer: 'Oferta de lanzamiento',
    popular: 'Más popular',
    cta: 'Pedir información',
    items: [
      {
        id: 'landing',
        name: 'Landing Page',
        text: 'Una página para presentar tu negocio o lanzar un producto.',
        was: '$7,500 MXN',
        price: '$5,500',
        features: [
          '1 página, hasta 4 secciones',
          'Diseño adaptado a celulares',
          'Formulario de contacto o botón de WhatsApp',
          'Configuración de dominio y hosting',
          'Listo en 7 días hábiles',
        ],
      },
      {
        id: 'business',
        name: 'Sitio para negocio',
        text: 'Un sitio completo para un pequeño negocio o servicio.',
        was: '$18,000 MXN',
        price: '$15,500',
        featured: true,
        features: [
          'Hasta 6 páginas (Inicio, Nosotros, Servicios, Contacto…)',
          'Diseño a la medida',
          'SEO básico + tu ubicación en Google Maps',
          'Configuración de dominio y hosting (primer año de dominio incluido)',
          'Listo en 30 días hábiles',
        ],
      },
      {
        id: 'portfolio',
        name: 'Sitio de portafolio',
        text: 'Para creativos y profesionales que quieren destacar.',
        was: '$11,000 MXN',
        price: '$8,800',
        features: [
          'Hasta 4 páginas',
          'Galería de proyectos que puedes seguir ampliando',
          'Páginas de Sobre mí, CV y contacto',
          'Redes sociales + configuración de dominio y hosting',
          'Listo en 20 días hábiles',
        ],
      },
    ],
    note: 'Los tiempos de entrega son en días hábiles y empiezan cuando recibo tu contenido (textos, logo y fotos). La renovación del dominio la paga el cliente y queda registrada a su nombre.',
    customStart: '¿Necesitas algo más grande, como una app web o una tienda en línea? ',
    customLink: 'Cuéntame',
    customEnd: ' y te envío una cotización a la medida.',
  },
  testimonials: {
    title: 'Lo que dicen quienes han trabajado conmigo',
    previous: 'Reseña anterior',
    next: 'Siguiente reseña',
    choose: 'Elegir una reseña',
    show: (name) => `Ver reseña de ${name}`,
  },
  about: {
    title: 'Hola, ¿qué tal?',
    photoAlt: 'Mildred Silva sonriendo en su escritorio',
    text: 'Soy Mildred, **desarrolladora web mexicana**, amante del café y creadora de contenido de Jalisco. Llevo más de **6 años creando productos de software** para empresas de tecnología en Estados Unidos y México, y ahora ayudo a negocios a tener sitios web que les traen clientes.',
    toolsTitle: 'HERRAMIENTAS QUE USO',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Qué necesito enviarte?',
        a: 'Tu logo, textos sobre tu negocio, fotos y algunos sitios web que te gusten como referencia. Si aún no tienes textos o fotos, te digo exactamente qué preparar.',
      },
      {
        q: '¿Cómo son los pagos?',
        a: '50% para empezar y 50% cuando tu sitio está listo para lanzarse. Puedes pagar por transferencia bancaria o en efectivo.',
      },
      {
        q: '¿Tendré que pagar algo más?',
        a: 'Solo la renovación anual del dominio y, si tu proyecto lo necesita, el hosting o servidor. El dominio queda registrado a tu nombre y te digo el costo exacto en la propuesta, antes de empezar. Yo me encargo de configurarlo todo.',
      },
      {
        q: '¿Puedo hacer cambios después del lanzamiento?',
        a: 'Sí. Cualquier problema lo corrijo gratis durante 30 días después del lanzamiento. Después, solo mándame lo que necesitas y te cotizo el cambio.',
      },
      {
        q: '¿Y si necesito algo que no está en un paquete?',
        a: 'Cuéntame. Tiendas en línea, sistemas de reservas y apps web son posibles, y te envío una cotización a la medida.',
      },
    ],
  },
  contact: {
    title: 'HAGAMOS TU SITIO WEB',
    text: 'Cuéntame de tu proyecto. Te respondo en menos de 48 horas con una idea del alcance, el precio y los tiempos. Después de eso agendamos la primera llamada.',
    email: 'soymildredsilva@gmail.com',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    emailLabel: 'Correo',
    emailPlaceholder: 'tu@negocio.com',
    need: '¿Qué necesitas?',
    options: ['Landing Page', 'Sitio para negocio', 'Sitio de portafolio', 'Algo a la medida'],
    message: 'Cuéntame de tu proyecto',
    messagePlaceholder: '¿A qué se dedica tu negocio y qué debe lograr el sitio web?',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    sent: '¡Gracias! Tu mensaje va en camino. Te respondo en menos de 48 horas.',
    error: 'No se pudo enviar tu mensaje. Intenta de nuevo o escríbeme a soymildredsilva@gmail.com.',
  },
  footer: {
    copyright: 'Copyright © 2026 soymildredsilva. Todos los derechos reservados. · Código 100% hecho en México',
    social: 'Redes sociales',
  },
  projects: {
    kicker: 'todo lo que he construido',
    title: 'TODOS MIS PROYECTOS',
    intro: 'Productos en los que he trabajado en empresas de tecnología y sitios que he creado para clientes.',
    visitSite: 'Ver sitio',
    visitApp: 'Ver app',
    ctaTitle: 'Tu proyecto puede ser el siguiente',
    cta: 'Empieza tu proyecto',
    items: {
      'cremeria-lider': {
        role: 'Proyecto para cliente · mayo 2025 – marzo 2026',
        text: 'Una app web que hace que crear pedidos en Cremería Lider sea más rápido y sin errores. Revisa cada pedido al capturarlo y lo guarda con el cliente correcto, así el equipo pierde menos tiempo corrigiendo errores. Se usa para manejar alrededor de 100 pedidos al día.',
      },
      fountain: {
        role: 'Ingeniera de software · mayo 2025 – actual',
        text: 'Una plataforma de contratación, onboarding y gestión de personal para empresas con equipos operativos de alto volumen, cuyos clientes contratan a más de 1.2 millones de trabajadores al año en 78 países. Desarrollo nuevas funciones y mejoras que ayudan a las empresas a contratar más rápido.',
      },
      salesloft: {
        role: 'Ingeniera de software Fullstack · 2021–2024',
        text: 'Una plataforma para que los equipos de ventas generen más ingresos, hagan pronósticos y cierren tratos. Trabajé en productos de integración de datos y analítica.',
      },
      roverpass: {
        role: 'Ingeniera de software Jr. · 2019–2021',
        text: 'Una aplicación web para reservar campamentos para RV en todo Estados Unidos.',
      },
      michelada: {
        role: 'Aprendiz · 2018–2019',
        text: 'Una consultora de desarrollo de software donde creé productos web y móviles para clientes.',
      },
    },
  },
}

export default es
