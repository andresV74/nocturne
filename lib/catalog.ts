import type { StaticImageData } from 'next/image';

import siteLogo from '@/src/assets/images/logo.webp';
import heroAuraWave from '@/src/assets/images/hero_aura_wave_1796418447389.jpg';
import productSerenaAlabaster from '@/src/assets/images/product_serena_alabaster_1796418447329.jpg';
import productNocturneObsidian from '@/src/assets/images/product_nocturne_obsidian_1796418446883.jpg';
import productVelourCeramic from '@/src/assets/images/product_velour_ceramic_1796418447951.jpg';
import productBotanicalElixir from '@/src/assets/images/product_botanical_elixir_1796418448654.jpg';
import editorialRitualSanctuary from '@/src/assets/images/editorial_ritual_sanctuary_1796418449405.jpg';

export type ProductCategory = 'resonators' | 'elixirs' | 'intimates' | 'signature';
export type RitualPathway = 'solo' | 'couples' | 'sensory';

export interface ProductFinish {
  name: string;
  swatchClass: string;
  ringClass?: string;
}

export interface ProductGalleryThumb {
  id: 'Profile' | 'Detail' | 'Packaging' | 'Ritual';
  label: string;
  kind: 'image' | 'detail-crop' | 'packaging-card';
  image?: StaticImageData;
  caption: string;
}

export interface ProductSpecColumn {
  index: string;
  title: string;
  icon: 'diamond' | 'droplets' | 'lock';
  items: { heading: string; detail: string }[];
}

export interface SanctuaryProduct {
  slug: string;
  name: string;
  displayTitle: string;
  subtitle: string;
  price: number;
  category: ProductCategory;
  pathway: RitualPathway;
  featuredOnHome: boolean;
  editionLabel: string;
  tag?: string;
  shortDesc: string;
  editorialDescription: string;
  secondaryDescription: string;
  materialLabel: string;
  specHighlight: string;
  resonanceBarPercent: number;
  image: StaticImageData;
  imageAlt: string;
  finishes: ProductFinish[];
  acousticDb: number;
  acousticLabel: string;
  harmonicRange: string;
  harmonicModes: string;
  runtimeLabel: string;
  specColumns: ProductSpecColumn[];
  gallery: ProductGalleryThumb[];
}

export const HEADER_MEDIA = {
  logo: siteLogo,
}

export const HERO_MEDIA = {
  auraWave: heroAuraWave,
  ritualSanctuary: editorialRitualSanctuary,
  nocturneObsidian: productNocturneObsidian,
  serenaAlabaster: productSerenaAlabaster,
};

export const PRODUCTS: SanctuaryProduct[] = [
  {
    slug: 'aura-wave',
    name: 'AURA WAVE',
    displayTitle: 'The Aura Wave',
    subtitle: 'Varita arquitectónica de doble estimulación',
    price: 185,
    category: 'resonators',
    pathway: 'solo',
    featuredOnHome: true,
    editionLabel: 'FORMA ESCULTÓRICA N.º 01',
    tag: 'Más vendido',
    shortDesc: 'Varita arquitectónica de doble estimulación con pulsos armónicos cinéticos.',
    editorialDescription:
      'Esculpida en silicona de platino color berenjena mate y asentada sobre un collar de champán cepillado, The Aura Wave canaliza dos ritmos cinéticos con facilidad por el contorno del cuerpo.',
    secondaryDescription:
      'Su carcasa de motor con amortiguación acústica mantiene el nivel de sonido por debajo de un susurro nocturno mientras sostiene ondas armónicas ricas y de baja frecuencia.',
    materialLabel: 'Berenjena y oro',
    specHighlight: '8 ritmos de pulso',
    resonanceBarPercent: 80,
    image: heroAuraWave,
    imageAlt:
      'Dispositivo de bienestar ergonómico escultórico de silicona color berenjena mate con collar de oro champán sobre piedra volcánica oscura',
    finishes: [
      { name: 'Berenjena y oro', swatchClass: 'bg-[#3a243b]' },
      { name: 'Obsidiana mate', swatchClass: 'bg-[#18171a]' },
    ],
    acousticDb: 37,
    acousticLabel: 'Motor ultrasilencioso < 38 dB',
    harmonicRange: '40–130 Hz',
    harmonicModes: '8 modos',
    runtimeLabel: '160 min',
    specColumns: [
      {
        index: '01 / Materiales',
        title: 'Materiales',
        icon: 'diamond',
        items: [
          {
            heading: 'Silicona de platino de grado médico',
            detail: 'Acabado aterciopelado, no poroso e hipoalergénico que se calienta rápidamente hasta la temperatura de la piel.',
          },
          {
            heading: 'Collar de aleación de champán cepillado',
            detail: 'Acento metálico mecanizado con precisión, equilibrado para un control cómodo con la palma.',
          },
        ],
      },
      {
        index: '02 / Dimensiones y potencia',
        title: 'Dimensiones e impermeabilidad',
        icon: 'droplets',
        items: [
          {
            heading: 'Sumergible IPX7',
            detail: 'Sellada herméticamente para rituales de baño y una limpieza sencilla con agua tibia.',
          },
          {
            heading: 'Base magnética USB-C',
            detail: 'Carga de 120 min / 160 min de autonomía. 172 × 44 × 38 mm · 180 g.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Paquete kraft neutro',
            detail: 'Se entrega en un embalaje exterior sin marcas y sin ninguna marca visible.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Los extractos aparecen de forma discreta como «EL-STUDIO SERVICES» para una privacidad total.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: heroAuraWave,
        caption: 'Perfil de estudio — Berenjena y oro',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: heroAuraWave,
        caption: 'Costura macro — Collar de champán cepillado',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Paquete kraft de doble ciego y estuche de recuerdo de lino',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Viñeta Santuario de noche',
      },
    ],
  },
  {
    slug: 'solace-arch',
    name: 'SOLACE ARCH',
    displayTitle: 'The Solace Arch',
    subtitle: 'Resonador pélvico ergonómico',
    price: 145,
    category: 'resonators',
    pathway: 'couples',
    featuredOnHome: true,
    editionLabel: 'FORMA ESCULTÓRICA N.º 02',
    tag: 'Impermeable IPX8',
    shortDesc: 'Resonador pélvico ergonómico en ónix medianoche mate y táctil.',
    editorialDescription:
      'Diseñado tanto para la intimidad en solitario como compartida, The Solace Arch equilibra la densidad estructural con una flexión sensible en cada curva.',
    secondaryDescription:
      'Sumergible hasta dos metros, con una silueta de silicona de una sola pieza sin costuras que descansa discretamente sobre cualquier bandeja de piedra.',
    materialLabel: 'Ónix mate cepillado',
    specHighlight: 'Sumergible 2 m',
    resonanceBarPercent: 100,
    image: productNocturneObsidian,
    imageAlt:
      'Dispositivo de bienestar ergonómico monolítico de obsidiana negra mate con anillo de oro cepillado sobre mármol Nero Marquina oscuro',
    finishes: [
      { name: 'Ónix mate cepillado', swatchClass: 'bg-[#171619]' },
      { name: 'Berenjena intenso', swatchClass: 'bg-[#3d2942]' },
    ],
    acousticDb: 38,
    acousticLabel: 'Motor ultrasilencioso < 38 dB',
    harmonicRange: '35–115 Hz',
    harmonicModes: '10 modos',
    runtimeLabel: '180 min',
    specColumns: [
      {
        index: '01 / Materiales',
        title: 'Materiales',
        icon: 'diamond',
        items: [
          {
            heading: 'Silicona de platino medianoche mate',
            detail: 'Elastómero de grado médico sin costuras, certificado libre de ftalatos y látex.',
          },
          {
            heading: 'Anillo PVD de champán de 18 k',
            detail: 'Banda táctil de referencia diseñada para una orientación intuitiva con poca luz.',
          },
        ],
      },
      {
        index: '02 / Dimensiones y potencia',
        title: 'Dimensiones e impermeabilidad',
        icon: 'droplets',
        items: [
          {
            heading: 'Impermeable IPX8 (2 m)',
            detail: 'Capacidad de inmersión total para rituales de baño e hidrosensoriales.',
          },
          {
            heading: 'Carga por inducción magnética',
            detail: 'Carga rápida de 90 min / 3 h de autonomía continua. 136 × 64 × 40 mm · 172 g.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Envío de doble ciego',
            detail: 'Caja kraft sin marcas con funda interior opaca sellada al vacío.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Los registros contables aparecen estrictamente como «EL-STUDIO SERVICES».',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productNocturneObsidian,
        caption: 'Perfil arquitectónico — Ónix mate',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productNocturneObsidian,
        caption: 'Acabado macro — Estudio en Nero Marquina',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Estuche de archivo kraft y lino sin marca',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Emparejamiento nocturno de mesita de noche',
      },
    ],
  },
  {
    slug: 'velour-touch',
    name: 'VELOUR TOUCH',
    displayTitle: 'The Velour Touch',
    subtitle: 'Piedra táctil de palma cerámica',
    price: 110,
    category: 'resonators',
    pathway: 'solo',
    featuredOnHome: true,
    editionLabel: 'FORMA ESCULTÓRICA N.º 03',
    tag: 'Premio de diseño',
    shortDesc: 'Piedra táctil cerámica para la palma con microresonancias de frecuencia calibradas.',
    editorialDescription:
      'Indistinguible de un guijarro de gres esmaltado de museo, The Velour Touch se calienta suavemente en la mano y transmite sutiles pulsos rítmicos.',
    secondaryDescription:
      'Diseñado para permanecer a la vista sobre un tocador o un pedestal de travertino junto a la cama sin delatar nunca su ingeniería interior.',
    materialLabel: 'Cerámica de esmalte fino',
    specHighlight: 'Base magnética',
    resonanceBarPercent: 67,
    image: productVelourCeramic,
    imageAlt:
      'Piedra táctil arquitectónica con forma de guijarro de cerámica esmaltada fina sobre tela de seda cruda color crema',
    finishes: [
      { name: 'Cerámica de esmalte fino', swatchClass: 'bg-[#e6dfd1]' },
      { name: 'Alabastro cálido', swatchClass: 'bg-[#f4eee2]' },
    ],
    acousticDb: 34,
    acousticLabel: 'Núcleo cerámico casi silencioso de 34 dB',
    harmonicRange: '45–140 Hz',
    harmonicModes: '6 modos',
    runtimeLabel: '140 min',
    specColumns: [
      {
        index: '01 / Materiales',
        title: 'Materiales',
        icon: 'diamond',
        items: [
          {
            heading: 'Cerámica vítrea de esmalte fino',
            detail: 'Carcasa cerámica no porosa cocida al horno combinada con una suave base de silicona médica.',
          },
          {
            heading: 'Núcleo de retención térmica',
            detail: 'Retiene un calor suave para un anclaje sensorial sin esfuerzo.',
          },
        ],
      },
      {
        index: '02 / Dimensiones y potencia',
        title: 'Dimensiones e impermeabilidad',
        icon: 'droplets',
        items: [
          {
            heading: 'Sellado contra salpicaduras y enjuague',
            detail: 'Chasis sellado IPX6 para una limpieza suave con agua tibia.',
          },
          {
            heading: 'Pedestal magnético inalámbrico',
            detail: '88 × 72 × 34 mm · 195 g. Se apoya de forma invisible sobre la piedra de carga incluida.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Forma de objeto a la vista',
            detail: 'Sin puertos, costuras ni indicadores LED visibles cuando está en su base.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Aparece en los extractos únicamente como «EL-STUDIO SERVICES».',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productVelourCeramic,
        caption: 'Perfil de gres sobre seda cruda',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productVelourCeramic,
        caption: 'Superficie cerámica de microesmalte',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Caja de presentación de archivo discreta',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Santuario de luz matinal',
      },
    ],
  },
  {
    slug: 'nectar-botanica',
    name: 'NECTAR BOTANICA',
    displayTitle: 'Nectar Botanica',
    subtitle: 'Elixir botánico termorreactivo',
    price: 58,
    category: 'elixirs',
    pathway: 'sensory',
    featuredOnHome: true,
    editionLabel: 'FORMULACIÓN APOTECARIA N.º 01',
    tag: '100 % orgánico',
    shortDesc: 'Elixir íntimo de rosa damascena y jojoba virgen prensada en frío.',
    editorialDescription:
      'Aceite botánico de pequeña producción mezclado con pétalos de rosa damascena orgánica, jojoba dorada prensada en frío y extracto de manzanilla calmante que se calienta suavemente al contacto con la piel.',
    secondaryDescription:
      'Presentado en vidrio ámbar esmerilado con protección UV y tapón cuentagotas de latón cepillado, formulado sin fragancias sintéticas, parabenos ni glicerina.',
    materialLabel: '100 ml / 3,4 fl oz',
    specHighlight: 'Termorreactivo',
    resonanceBarPercent: 100,
    image: productBotanicalElixir,
    imageAlt:
      'Frasco cuentagotas de vidrio ámbar esmerilado de aceite botánico tibio sobre travertino apomazado junto a pétalos de rosa damascena secos',
    finishes: [
      { name: 'Frasco de botica de 100 ml', swatchClass: 'bg-[#8a5a32]' },
      { name: 'Frasco de viaje de 30 ml', swatchClass: 'bg-[#b38656]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Pureza botánica prensada en frío',
    harmonicRange: 'pH 4,5 equilibrado',
    harmonicModes: '100 % vegano',
    runtimeLabel: '24 meses',
    specColumns: [
      {
        index: '01 / Botánicos',
        title: 'Composición botánica',
        icon: 'diamond',
        items: [
          {
            heading: 'Rosa damascena y jojoba virgen',
            detail: 'Lípidos de primera cosecha prensados en frío que imitan la barrera de hidratación natural de la piel.',
          },
          {
            heading: 'Raíz de jengibre termorreactiva',
            detail: 'Sutil sensación de microcalor sin capsaicina sintética ni mentol.',
          },
        ],
      },
      {
        index: '02 / Recipiente y volumen',
        title: 'Recipiente y volumen',
        icon: 'droplets',
        items: [
          {
            heading: 'Vidrio ámbar esmerilado con protección UV',
            detail: 'Frasco de botica de 100 ml / 3,4 fl oz que preserva los delicados botánicos activos.',
          },
          {
            heading: 'Fórmula compatible con silicona',
            detail: 'Sin glicerina y probada dermatológicamente para una armonía con pieles sensibles.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Etiquetado apto para tocador',
            detail: 'Tipografía botánica minimalista indistinguible de un cosmético de lujo.',
          },
          {
            heading: 'Paquete kraft neutro',
            detail: 'Protegido en pulpa moldeada biodegradable dentro de cajas de envío sin marcas.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productBotanicalElixir,
        caption: 'Recipiente ámbar esmerilado y rosa damascena',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productBotanicalElixir,
        caption: 'Conjunto de cuentagotas de latón cepillado',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Paquete kraft protector de doble ciego',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Ritual de botica de noche',
      },
    ],
  },
  {
    slug: 'the-nocturne-v',
    name: 'THE NOCTURNE V',
    displayTitle: 'The Nocturne V',
    subtitle: 'Escultura vibracional de doble armónico',
    price: 220,
    category: 'signature',
    pathway: 'couples',
    featuredOnHome: false,
    editionLabel: 'FORMA ESCULTÓRICA N.º 01',
    tag: 'Edición oscura Signature',
    shortDesc: 'Equilibrio ergonómico ponderado con resonancia de doble armónico en obsidiana mate.',
    editorialDescription:
      'Diseñada para descansar sin esfuerzo en la palma, The Nocturne V combina un equilibrio ergonómico ponderado con resonancia de doble armónico. Terminada a mano en silicona de platino curada aterciopelada y acentuada con oro champán cepillado de 18 k, ofrece ondas profundas y resonantes en un silencio casi total.',
    secondaryDescription:
      'Nuestro accionamiento propietario de doble armónico suspende micromotores dentro de una densa cámara de amortiguación acústica, eliminando el tableteo de alta frecuencia mientras amplifica la resonancia grave y profunda.',
    materialLabel: 'Obsidiana mate y oro',
    specHighlight: '12 cadencias armónicas',
    resonanceBarPercent: 95,
    image: productNocturneObsidian,
    imageAlt:
      'Escultura vibracional de doble armónico The Nocturne V en silicona de obsidiana mate con anillo de oro champán de 18 k sobre mármol Nero Marquina',
    finishes: [
      { name: 'Obsidiana mate y oro', swatchClass: 'bg-[#0f0e11]' },
      { name: 'Berenjena intenso', swatchClass: 'bg-[#544358]' },
    ],
    acousticDb: 38,
    acousticLabel: 'Motor ultrasilencioso < 38 dB',
    harmonicRange: '38 dB',
    harmonicModes: '12 modos',
    runtimeLabel: '3 h de autonomía',
    specColumns: [
      {
        index: '01 / Materiales',
        title: 'Materiales',
        icon: 'diamond',
        items: [
          {
            heading: 'Silicona de platino de grado médico',
            detail: 'Exterior aterciopelado hipoalergénico y no poroso, curado para aportar calidez segura para el cuerpo.',
          },
          {
            heading: 'Oro champán cepillado de 18 k',
            detail: 'Collar arquitectónico anodizado, equilibrado para un peso intuitivo en la palma.',
          },
        ],
      },
      {
        index: '02 / Dimensiones y potencia',
        title: 'Dimensiones e impermeabilidad',
        icon: 'droplets',
        items: [
          {
            heading: 'Sumergible IPX7',
            detail: 'Arquitectura totalmente sellada, creada para rituales de baño y ducha.',
          },
          {
            heading: 'Base magnética USB-C',
            detail: 'Carga de 120 min / 3 h de autonomía continua. 128 × 58 × 44 mm · 178 g.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Paquete kraft neutro',
            detail: 'Se entrega en un embalaje exterior sin marcas y sin ninguna marca visible.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'El extracto aparece de forma discreta como «EL-STUDIO SERVICES».',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productNocturneObsidian,
        caption: 'Nocturne V — Perfil arquitectónico',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productNocturneObsidian,
        caption: 'Detalle del anillo de oro champán de 18 k',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Caja de recuerdo de carbón mate con sello de cera',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Viñeta Santuario de noche',
      },
    ],
  },
  {
    slug: 'the-serena-alabaster',
    name: 'THE SERENA ALABASTER',
    displayTitle: 'The Serena Alabaster',
    subtitle: 'Escultura vibracional de doble armónico',
    price: 220,
    category: 'signature',
    pathway: 'solo',
    featuredOnHome: false,
    editionLabel: 'FORMA ESCULTÓRICA N.º 01',
    tag: 'Edición n.º 01',
    shortDesc: 'Contorno de piedra de río en silicona de alabastro mate y oro champán cepillado de 18 k.',
    editorialDescription:
      'Tallada en silueta como una piedra de río calentada por la luz de la tarde, The Serena Alabaster combina una resonancia de doble armónico ultrasilenciosa con silicona de platino aterciopelada y oro champán cepillado de 18 k.',
    secondaryDescription:
      'Diseñada para reposar abiertamente sobre un pedestal de travertino junto a la cama, su contorno orgánico acoge la palma mientras ofrece ondas graves y profundas calibradas para una restauración sensorial sin prisa.',
    materialLabel: 'Alabastro mate y oro',
    specHighlight: 'Resonancia 35–120 Hz',
    resonanceBarPercent: 95,
    image: productSerenaAlabaster,
    imageAlt:
      'Objeto de bienestar escultórico The Serena Alabaster en alabastro cálido mate y oro champán cepillado sobre piedra de travertino',
    finishes: [
      { name: 'Alabastro mate y oro', swatchClass: 'bg-[#e8e2d6]' },
      { name: 'Lino cálido', swatchClass: 'bg-[#dfd9ce]' },
    ],
    acousticDb: 36,
    acousticLabel: 'Motor ultrasilencioso < 38 dB',
    harmonicRange: '35–120 Hz',
    harmonicModes: '180 min',
    runtimeLabel: '180 min',
    specColumns: [
      {
        index: '01 / Materiales',
        title: 'Materiales',
        icon: 'diamond',
        items: [
          {
            heading: 'Silicona de platino de grado médico',
            detail: 'Acabado no poroso, hipoalergénico y seguro para el cuerpo que se calienta rápidamente hasta la temperatura de la piel.',
          },
          {
            heading: 'Oro champán cepillado de 18 k',
            detail: 'Base arquitectónica con recubrimiento PVD, ponderada para un equilibrio sin esfuerzo en la palma.',
          },
        ],
      },
      {
        index: '02 / Dimensiones y potencia',
        title: 'Dimensiones y potencia',
        icon: 'droplets',
        items: [
          {
            heading: 'Sumergible IPX7',
            detail: 'Totalmente sellada para rituales de baño y una limpieza sencilla con agua tibia.',
          },
          {
            heading: 'Base magnética USB-C',
            detail: 'Cuna de carga escultórica en tono travertino incluida. 124 × 56 × 42 mm · 165 g.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Paquete kraft neutro',
            detail: 'Se entrega en un embalaje exterior sin marcas y sin ninguna marca visible.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Los extractos aparecen de forma discreta como «EL-STUDIO SERVICES» para una privacidad total.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productSerenaAlabaster,
        caption: 'Serena Alabaster sobre pedestal de travertino',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productSerenaAlabaster,
        caption: 'Costura de oro champán cepillado de 18 k',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Caja de recuerdo de lino belga con relieve ciego',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Santuario matinal de lino junto a la cama',
      },
    ],
  },
  {
    slug: 'botanical-intimate-elixir',
    name: 'BOTANICAL INTIMATE ELIXIR',
    displayTitle: 'Botanical Intimate Elixir',
    subtitle: '50 ml — Escualano orgánico y manzanilla',
    price: 68,
    category: 'elixirs',
    pathway: 'sensory',
    featuredOnHome: false,
    editionLabel: 'FORMULACIÓN APOTECARIA N.º 02',
    tag: 'Prensado en frío',
    shortDesc: 'Suero restaurador de escualano vegetal sedoso y manzanilla azul.',
    editorialDescription:
      'Formulado en pequeñas tandas de botica a partir de escualano derivado de la aceituna, manzanilla romana y aceite de almendra dulce prensado en frío para un deslizamiento ingrávido y duradero.',
    secondaryDescription:
      'Libre de siliconas, derivados del petróleo y aromas sintéticos: deja la piel nutrida, calmada y flexible sin esfuerzo.',
    materialLabel: 'Ámbar esmerilado 50 ml',
    specHighlight: 'Escualano y manzanilla',
    resonanceBarPercent: 100,
    image: productBotanicalElixir,
    imageAlt:
      'Frasco cuentagotas de vidrio ámbar esmerilado de Botanical Intimate Elixir sobre piedra de travertino',
    finishes: [
      { name: 'Ámbar esmerilado 50 ml', swatchClass: 'bg-[#94643b]' },
      { name: 'Recarga Santuario 100 ml', swatchClass: 'bg-[#6e4625]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Validado dermatológicamente',
    harmonicRange: '100 % botánico',
    harmonicModes: 'pH equilibrado',
    runtimeLabel: '24 meses',
    specColumns: [
      {
        index: '01 / Ingredientes',
        title: 'Botánicos activos',
        icon: 'diamond',
        items: [
          {
            heading: 'Escualano derivado de la aceituna',
            detail: 'Emoliente ultraligero que se absorbe limpiamente sin dejar residuo pegajoso.',
          },
          {
            heading: 'Extracto de manzanilla silvestre',
            detail: 'Calma los tejidos delicados con botánicos esenciales ricos en azuleno.',
          },
        ],
      },
      {
        index: '02 / Cuidado de botica',
        title: 'Recipiente y pureza',
        icon: 'droplets',
        items: [
          {
            heading: 'Pipeta de precisión de 50 ml',
            detail: 'Cuentagotas de vidrio calibrado que dispensa gotas medidas sin desperdicio.',
          },
          {
            heading: 'Estándar hipoalergénico',
            detail: 'Sin parabenos, glicerina ni fragancias sintéticas.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Paquete kraft neutro',
            detail: 'Sello interior a prueba de manipulación dentro de una caja exterior sin marcas.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Facturado de forma discreta como «EA STUDIO HOLDINGS».',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: productBotanicalElixir,
        caption: 'Botella pipeta ámbar esmerilada de 50 ml',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: productBotanicalElixir,
        caption: 'Etiqueta botánica y collar de latón',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Caja de archivo kraft sin marcas',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Ritual de calma nocturno junto a la cama',
      },
    ],
  },
  {
    slug: 'evening-sanctuary-suite',
    name: 'EVENING SANCTUARY SUITE',
    displayTitle: 'Evening Sanctuary Suite',
    subtitle: 'Conjunto de seda de morera de 22 momme y gres',
    price: 165,
    category: 'intimates',
    pathway: 'sensory',
    featuredOnHome: false,
    editionLabel: 'EDICIÓN ÍNTIMA N.º 01',
    tag: 'Exclusivo del Atelier',
    shortDesc: 'Antifaz de seda pura de morera, recipiente de gres y vela de cera de abeja sumergida a mano.',
    editorialDescription:
      'Diseñado para enmarcar rituales nocturnos sin prisa, este conjunto de tres piezas reúne seda de morera pesada de 22 momme, un recipiente de gres torneado a mano para la mesita de noche y una vela de cera de abeja sin perfume.',
    secondaryDescription:
      'Creado en colaboración con tejedores textiles belgas y ceramistas independientes para una inmersión táctil silenciosa.',
    materialLabel: 'Lino crudo y seda',
    specHighlight: 'Conjunto de 3 piezas',
    resonanceBarPercent: 88,
    image: editorialRitualSanctuary,
    imageAlt:
      'Santuario de dormitorio de lujo con lino belga, recipiente cerámico de gres, botella de vidrio de botica y vela cálida',
    finishes: [
      { name: 'Seda Alabastro cálido', swatchClass: 'bg-[#e6dfd1]' },
      { name: 'Charmeuse obsidiana', swatchClass: 'bg-[#1c1b1e]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Inmersión sensorial táctil',
    harmonicRange: 'Seda de 22 momme',
    harmonicModes: '3 objetos',
    runtimeLabel: 'Hecho a mano',
    specColumns: [
      {
        index: '01 / Textiles y arcilla',
        title: 'Materiales artesanales',
        icon: 'diamond',
        items: [
          {
            heading: 'Seda de morera de 22 momme',
            detail: 'Antifaz de charmeuse de doble cara con banda elástica forrada, suave como una pluma.',
          },
          {
            heading: 'Gres torneado a mano',
            detail: 'Recipiente de arcilla cruda jaspeada mate, del tamaño adecuado para botánicos de noche o guardar el dispositivo.',
          },
        ],
      },
      {
        index: '02 / Atmósfera',
        title: 'Componentes del ritual',
        icon: 'droplets',
        items: [
          {
            heading: 'Vela de cera de abeja pura',
            detail: 'Combustión sin hollín de 4 horas con una calidez naturalmente sutil a miel.',
          },
          {
            heading: 'Instrucciones de cuidado',
            detail: 'Lavar la seda solo a mano en frío; la cerámica es apta para lavavajillas en ciclo delicado.',
          },
        ],
      },
      {
        index: '03 / Cuidado y discreción',
        title: 'Cuidado y discreción',
        icon: 'lock',
        items: [
          {
            heading: 'Bolsa antipolvo de lino belga',
            detail: 'Cada pieza se guarda dentro de una funda de viaje con cordón sin marca.',
          },
          {
            heading: 'Descriptor de facturación neutro',
            detail: 'Los extractos aparecen únicamente como «EL-STUDIO SERVICES».',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Perfil',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Conjunto de mesita de noche Evening Sanctuary',
      },
      {
        id: 'Detail',
        label: 'Detalle',
        kind: 'detail-crop',
        image: editorialRitualSanctuary,
        caption: 'Detalle de cerámica torneada a mano y vela',
      },
      {
        id: 'Packaging',
        label: 'Embalaje',
        kind: 'packaging-card',
        caption: 'Caja de recuerdo de lino belga sin marca',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: productVelourCeramic,
        caption: 'Tactilidad de seda y cerámica combinadas',
      },
    ],
  },
];

export function getProductBySlug(slug: string): SanctuaryProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
