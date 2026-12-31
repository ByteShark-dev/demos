const whatsappPhone = '524614220738';
const defaultCatalogMessage =
  'Hola ByteShark, vi las demos y me gustaria una propuesta para mi negocio.';
const localAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

function normalizeWhatsAppConfig(messageOrOptions = defaultCatalogMessage, phone = whatsappPhone) {
  if (typeof messageOrOptions === 'object' && messageOrOptions !== null) {
    return {
      phone: messageOrOptions.phone ?? whatsappPhone,
      message: messageOrOptions.message ?? defaultCatalogMessage,
    };
  }

  return {
    phone,
    message: messageOrOptions,
  };
}

export function buildWhatsAppUrl(messageOrOptions = defaultCatalogMessage, phone = whatsappPhone) {
  const config = normalizeWhatsAppConfig(messageOrOptions, phone);

  return `https://api.whatsapp.com/send?phone=${config.phone}&text=${encodeURIComponent(config.message)}`;
}

export function getDemoWhatsAppUrl(demoOrName) {
  if (typeof demoOrName === 'object' && demoOrName !== null) {
    const whatsappConfig = demoOrName.contact?.whatsapp;

    if (whatsappConfig?.phone || whatsappConfig?.message) {
      return buildWhatsAppUrl(whatsappConfig);
    }

    const demoName = demoOrName.businessName ?? demoOrName.name ?? 'esta demo';

    return buildWhatsAppUrl(
      `Hola ByteShark, vi la demo de ${demoName} y me gustaria adaptarla a mi negocio.`,
    );
  }

  return buildWhatsAppUrl(
    `Hola ByteShark, vi la demo de ${demoOrName} y me gustaria adaptarla a mi negocio.`,
  );
}

export const siteConfig = {
  routerBase: '/demos',
  brand: {
    name: 'ByteShark',
    tagline: 'Software creado para la próxima era',
    logoUrl: localAsset('brand/byteshark_graphic_logo.png'),
    logoDarkUrl: localAsset('brand/byteshark_graphic_logo_dark_navy.png'),
    compactWhite: localAsset('brand/byteshark-v2-white.svg'),
    compactNavy: localAsset('brand/byteshark-v2-navy.svg'),
    horizontalWhite: localAsset('brand/byteshark-v3-es-white.svg'),
    horizontalNavy: localAsset('brand/byteshark-v3-es-navy.svg'),
  },
  links: {
    mainSite: 'https://byteshark.app/',
    catalog: 'https://byteshark.app/demos/',
    github: 'https://github.com/byteshark-dev',
    email: 'mailto:contacto@byteshark.app',
  },
  contact: {
    whatsappPhone,
    whatsappMessage: defaultCatalogMessage,
    whatsappUrl: buildWhatsAppUrl(defaultCatalogMessage),
  },
  catalog: {
    title: 'Demos ByteShark',
    subtitle: 'Ejemplos interactivos de sitios web para distintos tipos de negocio.',
    description:
      'Explora propuestas de paginas web disenadas para mejorar presencia digital, captar clientes y facilitar contacto por WhatsApp.',
    ethicalNote:
      'Estas demos son ejemplos conceptuales creados por ByteShark. No representan clientes reales salvo que se indique lo contrario.',
    finalTitle: 'Quieres una pagina como estas para tu negocio?',
    finalCta: 'Contactar a ByteShark',
  },
};
