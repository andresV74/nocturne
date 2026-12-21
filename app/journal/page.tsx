import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '@/lib/catalog';

const ESSAYS = [
  {
    kicker: 'Acoustic Craft · 01',
    title: 'Designing Beneath the Threshold of Stillness',
    excerpt:
      'Why we suspended our dual-harmonic motors inside high-density medical silicone chambers to achieve a sub-38 dB resonance floor.',
    href: '/products/the-nocturne-v',
    cta: 'Examine The Nocturne V',
    image: HERO_MEDIA.nocturneObsidian,
  },
  {
    kicker: 'Tactile Form · 02',
    title: 'Objects That Belong on Travertine Plinths',
    excerpt:
      'Replacing sterile clinical plastics with river-stone geometry, kiln-fired ceramic glaze, and brushed 18k champagne gold.',
    href: '/products/the-serena-alabaster',
    cta: 'Examine The Serena Alabaster',
    image: HERO_MEDIA.serenaAlabaster,
  },
  {
    kicker: 'Botanical Alchemy · 03',
    title: 'Cold-Pressed Damask Rose & Plant Squalane',
    excerpt:
      'Formulating thermoreactive botanical oils without glycerin, synthetic fragrance, or petrochemicals for pure skin harmony.',
    href: '/products/nectar-botanica',
    cta: 'Explore Nectar Botanica',
    image: HERO_MEDIA.ritualSanctuary,
  },
];

export default function JournalPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-24 space-y-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
          Editorial Gazette
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-on-surface">
          Notes on Conscious Sensuality
        </h1>
        <p className="text-base sm:text-[17px] leading-7 text-on-surface-variant font-light">
          Monographs from our industrial designers, acoustic engineers, and botanical formulators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {ESSAYS.map((essay) => (
          <article
            key={essay.title}
            className="flex flex-col rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={essay.image}
                alt={essay.title}
                fill
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                  {essay.kicker}
                </p>
                <h2 className="font-display text-2xl text-on-surface">{essay.title}</h2>
                <p className="text-[14px] leading-6 text-on-surface-variant">{essay.excerpt}</p>
              </div>
              <Link
                href={essay.href}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-on-surface hover:text-secondary dark:hover:text-primary transition-colors"
              >
                <span>{essay.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
