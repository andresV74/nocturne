import type { StaticImageData } from 'next/image';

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
    subtitle: 'Dual-Stimulation Architectural Wand',
    price: 185,
    category: 'resonators',
    pathway: 'solo',
    featuredOnHome: true,
    editionLabel: 'SCULPTURAL FORM NO. 01',
    tag: 'Bestseller',
    shortDesc: 'Dual-stimulation architectural wand with kinetic harmonic pulses.',
    editorialDescription:
      'Sculpted in matte aubergine platinum silicone and grounded with a brushed champagne collar, The Aura Wave channels dual kinetic rhythms effortlessly into the contour of the body.',
    secondaryDescription:
      'Its acoustic-dampened motor housing keeps sound levels beneath a nocturnal whisper while sustaining rich, low-frequency harmonic waves.',
    materialLabel: 'Aubergine & Gold',
    specHighlight: '8 Pulse Rhythms',
    resonanceBarPercent: 80,
    image: heroAuraWave,
    imageAlt:
      'Sculptural ergonomic wellness device in matte aubergine silicone with champagne gold collar on dark volcanic stone',
    finishes: [
      { name: 'Aubergine & Gold', swatchClass: 'bg-[#3a243b]' },
      { name: 'Matte Obsidian', swatchClass: 'bg-[#18171a]' },
    ],
    acousticDb: 37,
    acousticLabel: '< 38 dB Whisper-Quiet Motor',
    harmonicRange: '40–130 Hz',
    harmonicModes: '8 Modes',
    runtimeLabel: '160 Min',
    specColumns: [
      {
        index: '01 / Materials',
        title: 'Materials',
        icon: 'diamond',
        items: [
          {
            heading: 'Medical-Grade Platinum Silicone',
            detail: 'Non-porous, hypoallergenic velvety finish that warms rapidly to skin temperature.',
          },
          {
            heading: 'Brushed Champagne Alloy Collar',
            detail: 'Precision-milled metallic accent balanced for effortless palm control.',
          },
        ],
      },
      {
        index: '02 / Dimensions & Power',
        title: 'Dimensions & Waterproofing',
        icon: 'droplets',
        items: [
          {
            heading: 'IPX7 Submersible',
            detail: 'Hermetically sealed for bath rituals and effortless warm-water cleansing.',
          },
          {
            heading: 'USB-C Magnetic Dock',
            detail: '120 min charge / 160 min runtime. 172 × 44 × 38 mm · 180 g.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Plain Kraft Parcel',
            detail: 'Delivered in unmarked outer packaging with zero external branding.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Statements appear discreetly as “EL-STUDIO SERVICES” for complete privacy.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: heroAuraWave,
        caption: 'Studio Profile — Aubergine & Gold',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: heroAuraWave,
        caption: 'Macro Seam — Brushed Champagne Collar',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Double-Blind Kraft Parcel & Linen Keepsake Suite',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Evening Sanctuary Vignette',
      },
    ],
  },
  {
    slug: 'solace-arch',
    name: 'SOLACE ARCH',
    displayTitle: 'The Solace Arch',
    subtitle: 'Ergonomic Pelvic Resonator',
    price: 145,
    category: 'resonators',
    pathway: 'couples',
    featuredOnHome: true,
    editionLabel: 'SCULPTURAL FORM NO. 02',
    tag: 'Waterproof IPX8',
    shortDesc: 'Ergonomic pelvic resonator in tactile matte midnight onyx.',
    editorialDescription:
      'Engineered for both solo and shared intimacy, The Solace Arch balances structural density with responsive flexion along every curve.',
    secondaryDescription:
      'Submersible up to two meters with a seamless unibody silicone silhouette that rests discreetly on any stone tray.',
    materialLabel: 'Brushed Matte Onyx',
    specHighlight: 'Submersible 2M',
    resonanceBarPercent: 100,
    image: productNocturneObsidian,
    imageAlt:
      'Monolithic matte obsidian black ergonomic wellness device with brushed gold ring on dark Nero Marquina marble',
    finishes: [
      { name: 'Brushed Matte Onyx', swatchClass: 'bg-[#171619]' },
      { name: 'Deep Aubergine', swatchClass: 'bg-[#3d2942]' },
    ],
    acousticDb: 38,
    acousticLabel: '< 38 dB Whisper-Quiet Motor',
    harmonicRange: '35–115 Hz',
    harmonicModes: '10 Modes',
    runtimeLabel: '180 Min',
    specColumns: [
      {
        index: '01 / Materials',
        title: 'Materials',
        icon: 'diamond',
        items: [
          {
            heading: 'Matte Midnight Platinum Silicone',
            detail: 'Zero-seam medical-grade elastomer certified phthalate and latex free.',
          },
          {
            heading: '18k Champagne PVD Ring',
            detail: 'Tactile index band engineered for intuitive low-light orientation.',
          },
        ],
      },
      {
        index: '02 / Dimensions & Power',
        title: 'Dimensions & Waterproofing',
        icon: 'droplets',
        items: [
          {
            heading: 'Waterproof IPX8 (2M)',
            detail: 'Full immersion capability for bath and hydro-sensory rituals.',
          },
          {
            heading: 'Magnetic Induction Charge',
            detail: '90 min fast charge / 3 hr continuous reserve. 136 × 64 × 40 mm · 172 g.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Double-Blind Shipping',
            detail: 'Unmarked kraft box with opaque vacuum-sealed interior sleeve.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Ledger records appear strictly as “EL-STUDIO SERVICES”.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productNocturneObsidian,
        caption: 'Architectural Profile — Matte Onyx',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productNocturneObsidian,
        caption: 'Macro Finish — Nero Marquina Study',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Unbranded Archival Kraft & Linen Case',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Nocturnal Bedside Pairing',
      },
    ],
  },
  {
    slug: 'velour-touch',
    name: 'VELOUR TOUCH',
    displayTitle: 'The Velour Touch',
    subtitle: 'Ceramic Palm Touchstone',
    price: 110,
    category: 'resonators',
    pathway: 'solo',
    featuredOnHome: true,
    editionLabel: 'SCULPTURAL FORM NO. 03',
    tag: 'Design Award',
    shortDesc: 'Ceramic palm touchstone with calibrated micro-frequency resonances.',
    editorialDescription:
      'Indistinguishable from a museum-grade glazed stoneware river pebble, The Velour Touch warms smoothly in the hand and transmits subtle rhythmic pulses.',
    secondaryDescription:
      'Designed to remain in plain sight on a dressing vanity or travertine bedside plinth without ever announcing its inner engineering.',
    materialLabel: 'Fine Glaze Ceramic',
    specHighlight: 'Magnetic Dock',
    resonanceBarPercent: 67,
    image: productVelourCeramic,
    imageAlt:
      'Modernist pebble-shaped fine glazed ceramic touchstone resting on draped raw cream silk fabric',
    finishes: [
      { name: 'Fine Glaze Ceramic', swatchClass: 'bg-[#e6dfd1]' },
      { name: 'Warm Alabaster', swatchClass: 'bg-[#f4eee2]' },
    ],
    acousticDb: 34,
    acousticLabel: '34 dB Near-Silent Ceramic Core',
    harmonicRange: '45–140 Hz',
    harmonicModes: '6 Modes',
    runtimeLabel: '140 Min',
    specColumns: [
      {
        index: '01 / Materials',
        title: 'Materials',
        icon: 'diamond',
        items: [
          {
            heading: 'Vitreous Fine Glaze Ceramic',
            detail: 'Non-porous kiln-fired ceramic shell paired with soft medical silicone base.',
          },
          {
            heading: 'Thermal Retention Core',
            detail: 'Retains gentle warmth for effortless sensory grounding.',
          },
        ],
      },
      {
        index: '02 / Dimensions & Power',
        title: 'Dimensions & Waterproofing',
        icon: 'droplets',
        items: [
          {
            heading: 'Splash & Rinse Sealed',
            detail: 'IPX6 sealed chassis for gentle cleansing with warm water.',
          },
          {
            heading: 'Wireless Magnetic Plinth',
            detail: '88 × 72 × 34 mm · 195 g. Rests invisibly on included charging stone.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Object-in-Plain-Sight Form',
            detail: 'Zero visible ports, seams, or LED indicators when docked.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Appears on statements solely as “EL-STUDIO SERVICES”.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productVelourCeramic,
        caption: 'Stoneware Profile on Raw Silk',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productVelourCeramic,
        caption: 'Micro-Glaze Ceramic Surface',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Discreet Archival Presentation Box',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Morning Light Sanctuary',
      },
    ],
  },
  {
    slug: 'nectar-botanica',
    name: 'NECTAR BOTANICA',
    displayTitle: 'Nectar Botanica',
    subtitle: 'Thermoreactive Botanical Warming Elixir',
    price: 58,
    category: 'elixirs',
    pathway: 'sensory',
    featuredOnHome: true,
    editionLabel: 'APOTHECARY FORMULATION NO. 01',
    tag: '100% Organic',
    shortDesc: 'Warming Damask rose and virgin cold-pressed jojoba intimate elixir.',
    editorialDescription:
      'Small-batch botanical oil blended from organic Damask rose petals, cold-pressed golden jojoba, and soothing chamomile extract that gently warms on skin contact.',
    secondaryDescription:
      'Housed in UV-protective frosted amber glass with a brushed brass dropper cap, formulated without synthetic fragrance, parabens, or glycerin.',
    materialLabel: '100ml / 3.4 fl oz',
    specHighlight: 'Thermoreactive',
    resonanceBarPercent: 100,
    image: productBotanicalElixir,
    imageAlt:
      'Frosted amber glass apothecary dropper bottle of botanical warming oil on honed travertine beside dried damask rose petals',
    finishes: [
      { name: '100ml Apothecary Glass', swatchClass: 'bg-[#8a5a32]' },
      { name: '30ml Travel Vial', swatchClass: 'bg-[#b38656]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Cold-Pressed Botanical Purity',
    harmonicRange: 'pH 4.5 Balanced',
    harmonicModes: '100% Vegan',
    runtimeLabel: '24 Months',
    specColumns: [
      {
        index: '01 / Botanicals',
        title: 'Botanical Composition',
        icon: 'diamond',
        items: [
          {
            heading: 'Damask Rose & Virgin Jojoba',
            detail: 'Cold-pressed first-harvest lipids mimicking natural skin moisture barrier.',
          },
          {
            heading: 'Thermoreactive Ginger Root',
            detail: 'Subtle micro-warming sensation without synthetic capsaicin or menthol.',
          },
        ],
      },
      {
        index: '02 / Vessel & Volume',
        title: 'Vessel & Volume',
        icon: 'droplets',
        items: [
          {
            heading: 'Frosted Amber UV Glass',
            detail: '100 ml / 3.4 fl oz apothecary bottle preserving delicate active botanicals.',
          },
          {
            heading: 'Silicone-Safe Formula',
            detail: 'Glycerin-free and dermatologically tested for sensitive skin harmony.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Vanity-Ready Labeling',
            detail: 'Minimal botanical typography indistinguishable from fine luxury skincare.',
          },
          {
            heading: 'Plain Kraft Parcel',
            detail: 'Cushioned in biodegradable molded pulp inside unmarked shipping cartons.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productBotanicalElixir,
        caption: 'Frosted Amber Vessel & Damask Rose',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productBotanicalElixir,
        caption: 'Brushed Brass Dropper Assembly',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Double-Blind Kraft Protective Parcel',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Evening Apothecary Ritual',
      },
    ],
  },
  {
    slug: 'the-nocturne-v',
    name: 'THE NOCTURNE V',
    displayTitle: 'The Nocturne V',
    subtitle: 'Dual-Harmonic Vibrational Sculpture',
    price: 220,
    category: 'signature',
    pathway: 'couples',
    featuredOnHome: false,
    editionLabel: 'SCULPTURAL FORM NO. 01',
    tag: 'Signature Dark Edition',
    shortDesc: 'Weighted ergonomic balance with dual-harmonic resonance in matte obsidian.',
    editorialDescription:
      'Engineered to rest effortlessly in the palm, The Nocturne V pairs weighted ergonomic balance with dual-harmonic resonance. Hand-finished in velvety platinum-cured silicone and accented with 18k brushed champagne gold, it delivers deep, resonant waves in near-total silence.',
    secondaryDescription:
      'Our proprietary dual-harmonic drive suspends micro-motors within a dense acoustic dampening chamber, eliminating high-frequency rattle while amplifying deep, low-end resonance.',
    materialLabel: 'Matte Obsidian & Gold',
    specHighlight: '12 Harmonic Cadences',
    resonanceBarPercent: 95,
    image: productNocturneObsidian,
    imageAlt:
      'The Nocturne V dual-harmonic vibrational sculpture in matte obsidian silicone with 18k champagne gold ring on Nero Marquina marble',
    finishes: [
      { name: 'Matte Obsidian & Gold', swatchClass: 'bg-[#0f0e11]' },
      { name: 'Deep Aubergine', swatchClass: 'bg-[#544358]' },
    ],
    acousticDb: 38,
    acousticLabel: '< 38 dB Whisper-Quiet Motor',
    harmonicRange: '38 dB',
    harmonicModes: '12 Modes',
    runtimeLabel: '3 Hr Runtime',
    specColumns: [
      {
        index: '01 / Materials',
        title: 'Materials',
        icon: 'diamond',
        items: [
          {
            heading: 'Medical-Grade Platinum Silicone',
            detail: 'Hypoallergenic, non-porous velvety exterior cured for body-safe warmth.',
          },
          {
            heading: '18k Brushed Champagne Gold',
            detail: 'Anodized architectural collar balanced for intuitive palm weighting.',
          },
        ],
      },
      {
        index: '02 / Dimensions & Power',
        title: 'Dimensions & Waterproofing',
        icon: 'droplets',
        items: [
          {
            heading: 'IPX7 Submersible',
            detail: 'Fully sealed architecture crafted for bath and shower rituals.',
          },
          {
            heading: 'USB-C Magnetic Dock',
            detail: '120 min charge / 3 hr continuous runtime. 128 × 58 × 44 mm · 178 g.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Plain Kraft Parcel',
            detail: 'Delivered in unmarked outer packaging with zero external branding.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Ledger reflects discreetly as “EL-STUDIO SERVICES”.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productNocturneObsidian,
        caption: 'Nocturne V — Architectural Profile',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productNocturneObsidian,
        caption: '18k Champagne Gold Ring Detail',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Matte Charcoal Keepsake Box & Wax Seal',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Nocturnal Sanctuary Vignette',
      },
    ],
  },
  {
    slug: 'the-serena-alabaster',
    name: 'THE SERENA ALABASTER',
    displayTitle: 'The Serena Alabaster',
    subtitle: 'Dual-Harmonic Vibrational Sculpture',
    price: 220,
    category: 'signature',
    pathway: 'solo',
    featuredOnHome: false,
    editionLabel: 'SCULPTURAL FORM NO. 01',
    tag: 'Edition No. 01',
    shortDesc: 'River-stone contour in matte alabaster silicone and 18k brushed champagne gold.',
    editorialDescription:
      'Carved in silhouette like a river stone warmed by afternoon light, The Serena Alabaster pairs whisper-quiet dual-harmonic resonance with velvety platinum silicone and brushed 18k champagne gold.',
    secondaryDescription:
      'Designed to rest openly on a bedside travertine plinth, its organic contour cradles the palm while delivering deep, low-frequency waves calibrated for unhurried sensory restoration.',
    materialLabel: 'Matte Alabaster & Gold',
    specHighlight: '35–120 Hz Resonance',
    resonanceBarPercent: 95,
    image: productSerenaAlabaster,
    imageAlt:
      'The Serena Alabaster sculptural wellness object in matte warm alabaster and brushed champagne gold resting on travertine stone',
    finishes: [
      { name: 'Matte Alabaster & Gold', swatchClass: 'bg-[#e8e2d6]' },
      { name: 'Warm Linen', swatchClass: 'bg-[#dfd9ce]' },
    ],
    acousticDb: 36,
    acousticLabel: '< 38 dB Whisper-Quiet Motor',
    harmonicRange: '35–120 Hz',
    harmonicModes: '180 Min',
    runtimeLabel: '180 Min',
    specColumns: [
      {
        index: '01 / Materials',
        title: 'Materials',
        icon: 'diamond',
        items: [
          {
            heading: 'Medical-Grade Platinum Silicone',
            detail: 'Non-porous, hypoallergenic, body-safe finish that warms rapidly to skin temperature.',
          },
          {
            heading: '18k Brushed Champagne Gold',
            detail: 'PVD-coated architectural base weighted for effortless balance in the palm.',
          },
        ],
      },
      {
        index: '02 / Dimensions & Power',
        title: 'Dimensions & Power',
        icon: 'droplets',
        items: [
          {
            heading: 'IPX7 Submersible',
            detail: 'Fully sealed for bath rituals and effortless cleansing with warm water.',
          },
          {
            heading: 'USB-C Magnetic Dock',
            detail: 'Sculptural travertine-toned charging cradle included. 124 × 56 × 42 mm · 165 g.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Plain Kraft Parcel',
            detail: 'Delivered in unmarked outer packaging with zero external branding.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Statements appear discreetly as “EL-STUDIO SERVICES” for complete privacy.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productSerenaAlabaster,
        caption: 'Serena Alabaster on Travertine Plinth',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productSerenaAlabaster,
        caption: 'Brushed 18k Champagne Gold Seam',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Blind-Debossed Belgian Linen Keepsake Box',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Morning Bedside Linen Sanctuary',
      },
    ],
  },
  {
    slug: 'botanical-intimate-elixir',
    name: 'BOTANICAL INTIMATE ELIXIR',
    displayTitle: 'Botanical Intimate Elixir',
    subtitle: '50ml — Organic Squalane & Chamomile',
    price: 68,
    category: 'elixirs',
    pathway: 'sensory',
    featuredOnHome: false,
    editionLabel: 'APOTHECARY FORMULATION NO. 02',
    tag: 'Cold-Pressed',
    shortDesc: 'Silky plant-derived squalane and blue chamomile restorative serum.',
    editorialDescription:
      'Formulated in small apothecary runs from olive-derived squalane, Roman chamomile, and cold-pressed sweet almond oil for weightless, long-lasting glide.',
    secondaryDescription:
      'Free of silicones, petroleum derivatives, and synthetic scents—leaving skin nourished, calm, and effortlessly supple.',
    materialLabel: '50ml Frosted Amber',
    specHighlight: 'Squalane & Chamomile',
    resonanceBarPercent: 100,
    image: productBotanicalElixir,
    imageAlt:
      'Botanical Intimate Elixir frosted amber glass dropper bottle on travertine stone',
    finishes: [
      { name: '50ml Frosted Amber', swatchClass: 'bg-[#94643b]' },
      { name: '100ml Sanctuary Refill', swatchClass: 'bg-[#6e4625]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Dermatologically Validated',
    harmonicRange: '100% Botanical',
    harmonicModes: 'pH Balanced',
    runtimeLabel: '24 Months',
    specColumns: [
      {
        index: '01 / Ingredients',
        title: 'Active Botanicals',
        icon: 'diamond',
        items: [
          {
            heading: 'Olive-Derived Squalane',
            detail: 'Featherlight emollient that absorbs cleanly without sticky residue.',
          },
          {
            heading: 'Wild Chamomile Extract',
            detail: 'Calms delicate tissue with soothing azulene-rich essential botanicals.',
          },
        ],
      },
      {
        index: '02 / Apothecary Care',
        title: 'Vessel & Purity',
        icon: 'droplets',
        items: [
          {
            heading: '50 ml Precision Pipette',
            detail: 'Calibrated glass dropper dispenses measured drops with zero waste.',
          },
          {
            heading: 'Hypoallergenic Standard',
            detail: 'Zero parabens, glycerin, or synthetic fragrances.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Plain Kraft Parcel',
            detail: 'Tamper-evident inner seal inside unmarked outer carton.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Billed discreetly under “EA STUDIO HOLDINGS”.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: productBotanicalElixir,
        caption: '50ml Frosted Amber Pipette Bottle',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: productBotanicalElixir,
        caption: 'Botanical Label & Brass Collar',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Unmarked Archival Kraft Box',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Bedside Evening Calm Ritual',
      },
    ],
  },
  {
    slug: 'evening-sanctuary-suite',
    name: 'EVENING SANCTUARY SUITE',
    displayTitle: 'Evening Sanctuary Suite',
    subtitle: '22-Momme Mulberry Silk & Stoneware Set',
    price: 165,
    category: 'intimates',
    pathway: 'sensory',
    featuredOnHome: false,
    editionLabel: 'INTIMATES EDITION NO. 01',
    tag: 'Atelier Exclusive',
    shortDesc: 'Pure mulberry silk blindfold, stoneware vessel, and hand-dipped beeswax taper.',
    editorialDescription:
      'Designed to frame unhurried nocturnal rituals, this three-piece suite unites heavyweight 22-momme mulberry silk, a hand-thrown stoneware bedside vessel, and an unscented beeswax taper.',
    secondaryDescription:
      'Created in partnership with Belgian textile weavers and independent ceramicists for quiet tactile immersion.',
    materialLabel: 'Raw Linen & Silk',
    specHighlight: '3-Piece Suite',
    resonanceBarPercent: 88,
    image: editorialRitualSanctuary,
    imageAlt:
      'Luxury bedroom sanctuary with Belgian linen, stoneware ceramic vessel, apothecary glass bottle, and warm taper candle',
    finishes: [
      { name: 'Warm Alabaster Silk', swatchClass: 'bg-[#e6dfd1]' },
      { name: 'Obsidian Charmeuse', swatchClass: 'bg-[#1c1b1e]' },
    ],
    acousticDb: 0,
    acousticLabel: 'Tactile Sensory Immersion',
    harmonicRange: '22-Momme Silk',
    harmonicModes: '3 Objects',
    runtimeLabel: 'Handcrafted',
    specColumns: [
      {
        index: '01 / Textiles & Clay',
        title: 'Artisanal Materials',
        icon: 'diamond',
        items: [
          {
            heading: '22-Momme Mulberry Silk',
            detail: 'Double-faced charmeuse eye mask with feather-soft covered elastic band.',
          },
          {
            heading: 'Hand-Thrown Stoneware',
            detail: 'Matte raw speckled clay vessel sized for bedside botanicals or device storage.',
          },
        ],
      },
      {
        index: '02 / Atmosphere',
        title: 'Ritual Components',
        icon: 'droplets',
        items: [
          {
            heading: 'Pure Beeswax Taper',
            detail: 'Soot-free 4-hour burn with naturally subtle honey warmth.',
          },
          {
            heading: 'Care Instructions',
            detail: 'Silk cold hand wash only; ceramic dishwasher-safe on delicate cycle.',
          },
        ],
      },
      {
        index: '03 / Care & Discretion',
        title: 'Care & Discretion',
        icon: 'lock',
        items: [
          {
            heading: 'Belgian Linen Dust Bag',
            detail: 'Each piece nests inside an unbranded drawstring travel pouch.',
          },
          {
            heading: 'Neutral Billing Descriptor',
            detail: 'Statements appear solely as “EL-STUDIO SERVICES”.',
          },
        ],
      },
    ],
    gallery: [
      {
        id: 'Profile',
        label: 'Profile',
        kind: 'image',
        image: editorialRitualSanctuary,
        caption: 'Evening Sanctuary Bedside Suite',
      },
      {
        id: 'Detail',
        label: 'Detail',
        kind: 'detail-crop',
        image: editorialRitualSanctuary,
        caption: 'Hand-Thrown Ceramic & Taper Detail',
      },
      {
        id: 'Packaging',
        label: 'Packaging',
        kind: 'packaging-card',
        caption: 'Unbranded Belgian Linen Keepsake Box',
      },
      {
        id: 'Ritual',
        label: 'Ritual',
        kind: 'image',
        image: productVelourCeramic,
        caption: 'Paired Silk & Ceramic Tactility',
      },
    ],
  },
];

export function getProductBySlug(slug: string): SanctuaryProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
