import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug } from '@/lib/catalog';
import { ProductDetailView } from '@/components/ProductDetailView';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Objeto no encontrado — Nocturne Velvet' };
  }
  return {
    title: `${product.displayTitle} — Nocturne Velvet`,
    description: product.editorialDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailView product={product} />;
}
