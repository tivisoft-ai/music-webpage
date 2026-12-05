/**
 * CONFIGURACIÓN CENTRAL DE LEOVINZ.COM
 * --------------------------------------------------------------
 * Todo lo que cambie con el tiempo (enlaces, números, precios, IDs)
 * se edita SOLO aquí. Lo marcado con TODO debes completarlo tú.
 */

export const site = {
  name: 'LeoVinz',
  url: 'https://leovinz.com',
  locale: 'es-CO',
  description:
    'LeoVinz: baladas, pop, rock en español y formato crossover de alto impacto para eventos corporativos, bares, matrimonios y fiestas privadas en Bogotá, la Sabana y Villavicencio.',

  // ---------- Contacto (Booking Manager) ----------
  whatsapp: '573015485944', // Formato internacional sin "+" ni espacios
  whatsappDisplay: '+57 301 548 5944',
  email: 'booking@leovinz.com',
  cobertura: ['Bogotá', 'Sabana de Bogotá', 'Villavicencio'],

  // ---------- Redes sociales ----------
  redes: {
    instagram: 'https://www.instagram.com/leitovinz/',
  },

  // ---------- Música original ----------
  musica: {
    spotify: '', // TODO: https://open.spotify.com/artist/XXXX
    youtube: '', // TODO: https://www.youtube.com/@XXXX
    youtubeMusic: '', // TODO: https://music.youtube.com/channel/XXXX
    // Para los reproductores con carga diferida (facade):
    spotifyEmbed: 'track/5wFbM64o17upKcr0VjYGr9', // "Siente" (lo que va después de open.spotify.com/)
    youtubeVideoId: '1tNS1CG2yVs', // Videoclip de "Siente" (último lanzamiento)
    cancionJuegoVideoId: 'QVRynwNuKZ8', // Videoclip de "Pedaleando sin parar" (canción más exitosa)

    // Último lanzamiento
    ultima: {
      titulo: 'Siente',
      spotify: 'https://open.spotify.com/track/5wFbM64o17upKcr0VjYGr9',
      youtube: 'https://youtu.be/1tNS1CG2yVs',
      appleMusic: 'https://music.apple.com/us/song/siente/6840608628',
    },
    // Canción más exitosa
    exito: {
      titulo: 'Pedaleando sin parar',
      youtube: 'https://youtu.be/QVRynwNuKZ8',
    },
  },

  // ---------- Videojuego "Pedaleando sin parar" ----------
  juego: {
    nombre: 'Pedaleando sin parar',
    // Página oficial del juego (Tivisoft Games). Los tres botones (jugar online,
    // APK y EXE) llevan a esta misma dirección.
    url: 'https://tivisoft.com/es/games',
    estudio: 'Tivisoft Games',
    version: '1.0.0', // TODO
    apkPeso: '', // TODO: ej. '85 MB'
    exePeso: '', // TODO: ej. '120 MB'
    sha256Apk: '', // Opcional: huella SHA-256 para verificar la descarga
    sha256Exe: '',
  },

  // ---------- Archivos ----------
  assets: {
    logoBlanco: '/assets/logo-leovinz-blanco.png', // Reemplaza por tu PNG/SVG real
    logoNegro: '/assets/logo-leovinz-negro.png',
    juegoArte: '/assets/pedaleando-sin-parar.png', // Ilustración del oso en bicicleta
    ogImage: '/assets/og-leovinz.jpg', // TODO: imagen 1200x630 para redes
    riderPdf: '', // TODO: '/assets/rider-tecnico-leovinz.pdf'
    pressKit: '', // TODO: enlace al press kit (Drive o PDF)
  },

  // ---------- Precios (blog de precios y servicios) ----------
  // Deja en null lo que no quieras publicar: se mostrará "Cotiza por WhatsApp".
  precios: {
    acustico: null as string | null, // TODO: ej. 'Desde $1.800.000 COP'
    rockPop: null as string | null, // TODO
    crossoverCompleto: null as string | null, // TODO
  },

  // ---------- Google Search Console ----------
  // Solo si verificas con el método "Etiqueta HTML": pega aquí el código
  // (lo que va en content="..."). Si verificas por DNS, déjalo vacío.
  googleSiteVerification: '',

  // ---------- Medición (opcional) ----------
  // Si los dejas vacíos, no se carga ningún script de terceros.
  analytics: {
    ga4Id: '', // ej. 'G-XXXXXXX'
    googleAdsId: 'AW-866461797',
    // Etiquetas de conversión que se envían en cada clic a WhatsApp.
    // Deja solo la que use tu campaña para no contar doble.
    googleAdsWhatsappLabels: [
      'zYGmCNed_MQdEOXQlJ0D', // "Click en whatsapp"
    ],
    // Contenedor de Google Tag Manager (opcional). Solo instala el contenedor;
    // las conversiones de arriba se envían directo, sin depender de él.
    gtmId: 'GTM-5T83P7BM',
  },
};

/** Rutas internas (todas terminan en "/" para GitHub Pages). */
export const routes = {
  home: '/',
  musica: '/musica-original/',
  juego: '/juego/',
  bogota: '/musica-eventos-bogota/',
  bogotaAds: '/lp/musica-eventos-bogota/',
  finDeAno: '/eventos-fin-de-ano/',
  servicios: '/servicios/',
  corporativos: '/servicios/eventos-corporativos/',
  rock: '/servicios/shows-de-rock-y-bares/',
  bodas: '/servicios/matrimonios-y-fiestas-privadas/',
  formatos: '/formatos-y-repertorio/',
  booking: '/booking/',
  blog: '/blog/',
  garantia: '/blog/resuelve-con-nosotros-garantia-musical-eventos/',
  precios: '/blog/precios-grupo-musical-eventos-bogota/',
};

export const nav = [
  { label: 'Música Original', href: routes.musica },
  { label: 'Shows en Vivo', href: routes.servicios },
  { label: 'Videojuego', href: routes.juego },
  { label: 'Blog', href: routes.blog },
];

/** Construye un enlace de WhatsApp con mensaje prellenado. */
export function wa(mensaje: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const mensajes = {
  general: 'Hola, quiero cotizar un show en vivo de LeoVinz. Fecha del evento: ___ Ciudad: ___ Tipo de evento: ___',
  corporativo: 'Hola, quiero cotizar a LeoVinz para un evento corporativo. Empresa: ___ Fecha: ___ Ciudad: ___ Número de invitados: ___',
  finDeAno: 'Hola, quiero cotizar música en vivo para nuestra fiesta de fin de año. Empresa: ___ Fecha: ___ Ciudad: ___ Formato (Baladas, Pop y Rock; Crossover completo o Acústico): ___',
  rock: 'Hola, quiero cotizar un show en vivo de LeoVinz para mi bar/hotel. Lugar: ___ Fecha: ___',
  boda: 'Hola, quiero cotizar a LeoVinz para un matrimonio / fiesta privada. Fecha: ___ Ciudad: ___ Invitados: ___',
  urgente: 'Hola, me cancelaron la música para mi evento y necesito una solución urgente. Fecha: ___ Ciudad: ___ Hora: ___',
  bogota: 'Hola, quiero cotizar música en vivo para un evento en Bogotá. Fecha: ___ Zona: ___ Tipo de evento: ___',
  rider: 'Hola, quiero recibir el rider técnico y los formatos de LeoVinz para mi evento.',
};
