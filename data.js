// Todo el contenido de la web vive acá. Para sumar a alguien o cambiar un texto, se toca solo este archivo.
// Lo que dice COMPLETAR lo reemplaza Guille. No se inventa ningún dato.
window.DATA = {
  fechaRedes: "17/12/2026",
  nombre: "Guille Bassi | Pádel",
  frase: "Un jugador de Formosa con proyección y un equipo que se está armando.",

  contacto: {
    whatsapp: "",            // COMPLETAR: número con código de país, ej. 54370XXXXXXX
    mail: ""                 // COMPLETAR: mail para marcas
  },

  redes: [
    { red: "Instagram", usuario: "@guille_bassi", url: "https://www.instagram.com/guille_bassi/",
      datos: [["2.221", "seguidores"], ["35", "publicaciones"]] },
    { red: "TikTok", usuario: "@guillebassi__", url: "https://www.tiktok.com/@guillebassi__",
      datos: [["28", "seguidores"], ["816", "me gusta"]] }
  ],

  jugador: [
    ["Ciudad", "Formosa Capital, Argentina"],
    ["Estudios", "Licenciatura en Sistemas de Información"],
    ["Club", "Le Club Formosa"],
    ["Torneos de este año", "Final en Ferro Pádel y semifinal en Pádel Gus"]
  ],

  pilares: [
    ["Competencia", "Jugamos torneos y llevamos a cada marca a la cancha."],
    ["Contenido", "Grabamos, editamos y publicamos nuestro propio contenido."],
    ["Tecnología", "Armamos nuestras propias webs y herramientas digitales, así que podemos medir y mostrar resultados reales."]
  ],

  busca: [
    ["Sponsors", "Marcas y comercios que nos acompañen con equipamiento, inscripciones o apoyo, a cambio de visibilidad en torneos y redes, contenido y resultados medidos."],
    ["Representación", "Alguien que nos ayude a conseguir y negociar acuerdos con marcas."],
    ["Equipo y colaboradores", "Entrenamiento, preparación física, salud, contenido y otros que quieran sumarse."]
  ],

  ofrecemos: [
    ["Constancia", "Entrenamos de lunes a viernes y jugamos torneos."],
    ["Contenido propio", "Instagram y TikTok, hechos por el equipo."],
    ["Medición real", "Informes con números, no promesas."],
    ["Presencia local", "En la cancha, en el club y en redes de Formosa."]
  ],

  // estado: "acompana" | "propuesta" | "busca"
  equipo: [
    { nombre: "Academia NR", rol: "Entrenamiento y sponsor", estado: "acompana",
      texto: "Nos entrena de lunes a viernes en Le Club Formosa y también nos sponsorea. Profe a cargo: Nacho Román.",
      link: "https://cedetec-ti.github.io/nr-academia-web/", linkTexto: "Ver la web de la academia", logo: "" },
    { nombre: "Full Spin", rol: "Sponsor principal y Embajador oficial en Formosa", estado: "propuesta",
      texto: "Tienda de pádel y tenis de mesa de Ale. Acuerdo en conversación.", link: "#fullspin", linkTexto: "Ver la propuesta", logo: "" },
    { nombre: "Representación", rol: "Representante", estado: "busca",
      texto: "Buscamos a alguien que nos ayude a conseguir y negociar acuerdos con marcas.", link: "#sumate", linkTexto: "Quiero sumarme", logo: "" },
    { nombre: "Preparación física, kinesiología y más", rol: "Equipo y otros sponsors", estado: "busca",
      texto: "Buscamos profesionales y marcas que quieran acompañar el proyecto.", link: "#sumate", linkTexto: "Quiero sumarme", logo: "" }
  ],
  estados: { acompana: "Ya nos acompaña", propuesta: "En conversación", busca: "Se busca" },

  paquetes: [
    { nivel: "Nivel 1", nombre: "Apoyo", recomendado: false,
      aporta: ["Descuento fijo de COMPLETAR % en las compras del jugador."],
      damos: ["2 contenidos por mes con mención a la marca.", "La marca en la bio, con link.", "Código de descuento propio."] },
    { nivel: "Nivel 2", nombre: "Socio", recomendado: true,
      aporta: ["Equipamiento por temporada: paleta, pelotas y accesorios (detalle: COMPLETAR)."],
      damos: ["4 contenidos por mes, 2 de ellos reseñas.", "Logo de la marca en torneos.", "Código de descuento propio.", "Informe mensual."] },
    { nivel: "Nivel 3", nombre: "Principal", recomendado: false,
      aporta: ["Todo lo del nivel Socio.", "Inscripciones a COMPLETAR torneos por año."],
      damos: ["8 contenidos por mes.", "Logo principal en el pecho.", "Exclusividad como tienda de pádel en Formosa.", "Presencia en los eventos de la marca."] }
  ],
  reglasPaquetes: [
    "La exclusividad solo aplica en el nivel Principal. En Apoyo y Socio podemos sumar otros sponsors avisando antes.",
    "Una comisión por las ventas con el código se conversa en la primera revisión.",
    "Los paquetes sirven para cualquier marca, no solo para Full Spin."
  ],

  medimos: [
    "Ventas con nuestro código", "Consultas que llegan por nosotros", "Seguidores nuevos",
    "Vistas e interacciones", "Clics al link de la tienda", "Torneos con la marca"
  ],

  fullspin: {
    estado: "Propuesta: todavía no está firmada",
    texto: "Proponemos que Full Spin sea sponsor principal del proyecto y que representemos a la tienda en torneos y en redes.",
    embajador: [
      "Guille sería el Embajador oficial de Full Spin en Formosa.",
      "Un título exclusivo: mientras dure el acuerdo, la tienda no nombra a otro embajador en Formosa.",
      "Si otros jugadores o creadores quieren colaborar con la tienda, Guille coordina.",
      "La decisión final es siempre de Full Spin."
    ],
    tienda: "Tienda online de pádel y tenis de mesa, con envíos a todo el país. Datos tomados de fullspin.com.ar el 17/12/2026.",
    marcas: ["Adidas", "Bullpadel", "Nox", "Siux", "StarVie", "Wilson", "Lok"],
    instagram: "@fullspinargentina",
    prueba: "3 meses de prueba, con revisión al final y salida con 15 días de aviso."
  },

  // Capturas reales de las redes (las pasó Guillermo el 17/12/2026). Para sumar una: copiarla a fotos/redes/ y agregar una línea.
  capturas: [
    { img: "fotos/redes/instagram-perfil.png", texto: "Instagram @guille_bassi, al 17/12/2026" },
    { img: "fotos/redes/instagram-publicaciones.png", texto: "Publicaciones en cancha" }
  ],

  videos: [
    { titulo: "COMPLETAR: video destacado 1", url: "" },
    { titulo: "COMPLETAR: video destacado 2", url: "" },
    { titulo: "COMPLETAR: video destacado 3", url: "" }
  ],


  // Galería de equipamiento. Para sumar una foto: copiarla a fotos/ y agregar una línea.
  galeria: [
    { marca: "Nox", nombre: "Genius 18K Alum", img: "fotos/nox/genius-18k-alum-by-agustin-tapia-2027-palas-pagenius1827nox-8207354.png" },
    { marca: "Nox", nombre: "Genius Attack 18K Alum", img: "fotos/nox/genius-attack-18k-alum-by-agustin-tapia-2027-palas-pageniusat1827nox-8801520.png" },
    { marca: "Nox", nombre: "Ventus Hybrid 12K Xtrem", img: "fotos/nox/ventus-hybrid-12k-xtrem-by-edu-alonso-2027-palas-paventush1227nox-2077072.png" },
    { marca: "Nox", nombre: "Ventus Control 3K", img: "fotos/nox/ventus-control-3k-by-miguel-lamperti-2027-palas-paventus327nox-6216966.png" },
    { marca: "Adidas", nombre: "Remera Club Tennis Climacool", img: "fotos/adidas/remera-club-tennis-climacool-blanca.jpg" },
    { marca: "Adidas", nombre: "Shorts Club Climacool", img: "fotos/adidas/shorts-club-climacool-negro.jpg" },
    { marca: "Adidas", nombre: "Zapatillas GameCourt 3", img: "fotos/adidas/zapatillas-gamecourt-3-negro.jpg" },
    { marca: "Bullpadel", nombre: "Vertex 05", img: "fotos/bullpadel/vertex-05.jpg" },
    { marca: "Bullpadel", nombre: "Xplo", img: "fotos/bullpadel/xplo.jpg" },
    { marca: "Bullpadel", nombre: "Elite 02", img: "fotos/bullpadel/elite-02.jpg" },
    { marca: "Bullpadel", nombre: "Neuron 02 Edge", img: "fotos/bullpadel/neuron-02-edge.jpg" },
    { marca: "Bullpadel", nombre: "Sudadera Erasne", img: "fotos/bullpadel/sudadera-bullpadel-erasne-negro.jpg" },
    { marca: "Bullpadel", nombre: "Zapatillas Vertex Vibram", img: "fotos/bullpadel/zapbullpadel-vertex-vibram-26i-asfalto.jpg" }
  ],

  fotos: {   // COMPLETAR: poner el archivo cuando lleguen, ej. "fotos/portada.jpg"
    portada: "", cancha: "",
    jugador: ["fotos/guille/guille1.jpg", "fotos/guille/guille2.jpg", "fotos/guille/guille3.jpg"],
    portadaVideo: "video/portada.mp4"   // video de fondo de la portada (blanco y negro, sin sonido)
  },

  // Formularios. Para sumar uno nuevo, agregar un bloque acá.
  formularios: {
    sponsor: {
      titulo: "Quiero ser sponsor", bajada: "Contanos quién son y cómo les gustaría acompañarnos.",
      campos: [
        ["nombre", "Nombre y apellido", "text", true],
        ["marca", "Marca o comercio", "text", true],
        ["contacto", "WhatsApp o mail", "text", true],
        ["nivel", "Nivel que les interesa", "select", false, ["Apoyo", "Socio", "Principal", "Todavía no sé"]],
        ["mensaje", "Mensaje", "textarea", false]
      ]
    },
    colaborador: {
      titulo: "Quiero sumarme al equipo", bajada: "Representación, preparación física, salud, contenido u otra forma de ayudar.",
      campos: [
        ["nombre", "Nombre y apellido", "text", true],
        ["rol", "Cómo querés sumarte", "select", true, ["Representación", "Preparación física", "Kinesiología / salud", "Contenido", "Otro"]],
        ["contacto", "WhatsApp o mail", "text", true],
        ["mensaje", "Mensaje", "textarea", false]
      ]
    }
  }
};
