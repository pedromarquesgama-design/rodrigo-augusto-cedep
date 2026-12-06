import React, { useState } from 'react';
import { Heart, Plus, Check, ArrowUpRight } from 'lucide-react';
import { Product } from '../types/product';
import { useShop } from '../context/ShopContext';
import { ProductVisual } from '../components/ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleFavorite, isFavorite, setSelectedProduct } = useShop();
  const [added, setAdded] = useState(false);
  const fav = isFavorite(product.id);
  const variation = product.variations[0];

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-white to-[#F1F3F8]">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="flex h-[260px] w-full items-center justify-center px-6 pt-6 sm:h-[300px]"
          aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>

        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#17191D] backdrop-blur">
          {product.brand}
        </span>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={fav}
          aria-label={fav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur transition-colors ${
            fav
              ? 'border-[#D9252A] bg-white text-[#D9252A]'
              : 'border-white/60 bg-white/80 text-[#5A5D66] hover:text-[#D9252A]'
          }`}
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 text-[10px] font-extrabold uppercase tracking-wider text-[#17191D] shadow-sm backdrop-blur hover:bg-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            Ver ficha
          </button>
          <button
            type="button"
            onClick={() => {
              if (!variation) return;
              addToCart(product, variation, 1);
              setAdded(true);
              setTimeout(() => setAdded(false), 1200);
            }}
            className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors ${
              added ? 'bg-emerald-600' : 'bg-[#D9252A] hover:bg-[#B81D22]'
            }`}
          >
            {added ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
            {added ? 'Adicionado' : 'Orçar'}
          </button>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <div className="flex items-center gap-1.5">
          {product.viscosities.slice(0, 2).map((v) => (
            <span
              key={v}
              className="rounded-full border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-[#202C70]"
            >
              {v}
            </span>
          ))}
          <span className="ml-auto font-mono text-[9px] text-[#9BA0AA]">{product.code}</span>
        </div>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="mt-1.5 block w-full text-left text-sm font-extrabold leading-snug text-[#17191D] hover:text-[#202C70]"
        >
          {product.name}
        </button>
        <p className="mt-0.5 text-[11px] text-[#737780]">
          {product.packaging} · {product.productType}
        </p>
      </div>
    </article>
  );
};
