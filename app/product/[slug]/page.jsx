import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import { PRODUCTS, bySlug } from '@/lib/products';

export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const product = bySlug((await params).slug);
  return { title: product ? `${product.name} | HAMMER` : 'HAMMER' };
}

export default async function Page({ params }) {
  const product = bySlug((await params).slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}
