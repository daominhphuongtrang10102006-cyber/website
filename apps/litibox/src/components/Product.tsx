import { Link } from '@tanstack/react-router';
import { Gift, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@project/components/ui/button';
import { useCart } from '../lib/cart';
import { SEASON_INFO, finalPrice, includesBrush, vnd, type Product } from '../lib/products';
import { GiftIcon } from './Logo';
import { PRODUCT_IMAGES, REAL_PRODUCT_IMAGES, isIllustration } from '../lib/siteImages';

/** Ảnh minh họa set: bảng màu theo mùa trên nền hộp quà. */
export function SetVisual({ product, variant = 0, className = '' }: { product: Product; variant?: number; className?: string }) {
  const sw = product.season ? SEASON_INFO[product.season].swatches : ['#F2C4CE', '#BFE3F5', '#FFFFFF', '#F8B49A', '#C9B6D9'];
  const layouts = [
    <div key="a" className="grid grid-cols-3 gap-2 w-3/4">{sw.slice(0, 3).map((c, i) => <div key={i} className="aspect-square rounded-full shadow-md ring-4 ring-white" style={{ background: c }} />)}</div>,
    <div key="b" className="grid grid-cols-3 grid-rows-3 gap-1 w-1/2 p-2 bg-white rounded-xl shadow-md">{Array.from({ length: 9 }).map((_, i) => <div key={i} className="aspect-square rounded" style={{ background: sw[i % sw.length] }} />)}</div>,
    <div key="c" className="flex items-end gap-3 h-1/2">{sw.slice(0, 4).map((c, i) => <div key={i} className="w-6 rounded-t-full rounded-b-md shadow-md" style={{ background: c, height: `${60 + i * 12}%` }} />)}</div>,
    <div key="d" className="flex flex-col items-center gap-2"><GiftIcon className="size-24" /><div className="flex gap-1">{sw.map((c, i) => <span key={i} className="size-4 rounded-full ring-2 ring-white" style={{ background: c }} />)}</div></div>,
  ];
  const real = variant === 0 ? REAL_PRODUCT_IMAGES[product.slug] : undefined;
  if (real) {
    // Real photos may be 4:3 with handwritten labels near the edges: show the whole photo,
    // filling the square with a blurred copy behind it instead of cropping.
    return (
      <div className={`relative aspect-square rounded-2xl overflow-hidden bg-muted ${className}`}>
        <img src={real} alt="" aria-hidden className="absolute inset-0 size-full object-cover scale-110 blur-xl opacity-70" />
        <img src={real} alt={product.name} loading="lazy" className="relative size-full object-contain" />
        {product.season && <span className="absolute bottom-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-white/85 rounded-full px-2 py-0.5">{product.season}</span>}
      </div>
    );
  }
  const photo = variant === 0 ? PRODUCT_IMAGES[product.slug] : undefined;
  if (photo) {
    return (
      <div className={`relative aspect-square rounded-2xl overflow-hidden bg-muted ${className}`}>
        <img src={photo} alt={product.name} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {product.season && <span className="absolute bottom-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-white/85 rounded-full px-2 py-0.5">{product.season}</span>}
        <span className="absolute bottom-2 right-2 text-[9px] text-foreground/70 bg-white/75 rounded-full px-1.5 py-0.5">Ảnh minh hoạ</span>
      </div>
    );
  }
  return (
    <div className={`relative aspect-square rounded-2xl overflow-hidden grid place-items-center bg-gradient-to-br from-muted via-background to-secondary ${className}`}>
      {layouts[variant % layouts.length]}
      {product.season && <span className="absolute bottom-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-white/80 rounded-full px-2 py-0.5">{product.season}</span>}
    </div>
  );
}

/** One photo in a square frame: whole photo visible, blurred copy fills the edges. */
export function PhotoFrame({ src, alt, className = '', small = false }: { src: string; alt: string; className?: string; small?: boolean }) {
  return (
    <div className={`relative aspect-square rounded-2xl overflow-hidden bg-muted ${className}`}>
      <img src={src} alt="" aria-hidden className="absolute inset-0 size-full object-cover scale-110 blur-xl opacity-70" />
      <img src={src} alt={alt} loading="lazy" className="relative size-full object-contain" />
      {!small && isIllustration(src) && <span className="absolute bottom-2 right-2 text-[9px] text-foreground/70 bg-white/75 rounded-full px-1.5 py-0.5">Ảnh minh hoạ</span>}
    </div>
  );
}

export function PriceTag({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold text-primary ${large ? 'text-3xl' : 'text-lg'}`}>{vnd(finalPrice(product))}</span>
      {product.voucher > 0 && <>
        <span className="text-sm text-muted-foreground line-through">{vnd(product.price)}</span>
        <span className="text-xs font-semibold text-primary bg-muted rounded px-1.5">Giảm {vnd(product.voucher)}</span>
      </>}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group rounded-3xl border border-border bg-card p-3 flex flex-col gap-3 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition">
      <Link to="/san-pham/$slug" params={{ slug: product.slug }} className="relative">
        <SetVisual product={product} />
        {product.bestSeller && <span className="absolute top-2 left-2 text-[11px] font-bold bg-primary text-primary-foreground rounded-full px-2 py-0.5">Best seller</span>}
      </Link>
      <div className="flex-1 px-1">
        <Link to="/san-pham/$slug" params={{ slug: product.slug }} className="font-semibold leading-snug hover:text-primary">{product.name}</Link>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.components.map(c => c.shade).join(' · ')}</p>
      </div>
      <div className="px-1"><PriceTag product={product} /></div>
      <Button size="sm" variant="secondary" onClick={() => { add(product.id); toast.success(`Đã thêm ${product.name} vào giỏ`); }}>
        <ShoppingBag className="size-4" />Bỏ vào giỏ
      </Button>
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {sub && <p className="text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}
