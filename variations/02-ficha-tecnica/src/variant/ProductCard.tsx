import React, { useState } from 'react';
import { Heart, Plus, Check } from 'lucide-react';
import { Product } from '../types/product';
import { useShop } from '../context/ShopContext';
import { ProductVisual } from '../components/ProductVisual';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { addToCart, toggleFavorite, isFavorite, setSelectedProduct } = useShop();
  const [added, setAdded] = useState(false);
  const fav = isFavorite(product.id);
  const variation = product.variations[0];

  const add = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!variation) return;
    addToCart(product, variation, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-[#D7DAE0] bg-white transition-colors hover:border-[#202C70]">
      <div className="relative flex items-stretch gap-3 border-b border-[#EDEEF1] bg-[#F8F9FB] p-3">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="w-20 shrink-0 rounded border border-[#E5E7EB] bg-white p-1"
          aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="sm" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#737780]">
              {product.code}
            </span>
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={fav}
              aria-label={fav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
              className={`rounded p-1 transition-colors ${
                fav ? 'text-[#D9252A]' : 'text-[#9BA0AA] hover:text-[#D9252A]'
              }`}
            >
              <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="mt-1 block w-full text-left text-[13px] font-extrabold leading-snug text-[#17191D] hover:text-[#202C70]"
          >
            {product.name}
          </button>
          <p className="mt-0.5 text-[11px] text-[#737780]">
            {product.brand} · {product.productType}
          </p>
        </div>
      </div>

      <dl className="grid flex-1 grid-cols-2 gap-px bg-[#EDEEF1] text-[11px]">
        <div className="bg-white px-3 py-2">
          <dt className="font-mono text-[9px] uppercase tracking-wider text-[#9BA0AA]">SAE</dt>
          <dd className="mt-0.5 truncate font-mono font-bold text-[#17191D]">
            {product.viscosities.slice(0, 2).join(' · ') || '—'}
          </dd>
        </div>
        <div className="bg-white px-3 py-2">
          <dt className="font-mono text-[9px] uppercase tracking-wider text-[#9BA0AA]">Embalagem</dt>
          <dd className="mt-0.5 truncate font-mono font-bold text-[#17191D]">
            {product.packaging}
          </dd>
        </div>
        {!compact && (
          <>
            <div className="col-span-2 bg-white px-3 py-2">
              <dt className="font-mono text-[9px] uppercase tracking-wider text-[#9BA0AA]">
                Especificações
              </dt>
              <dd className="mt-1 flex flex-wrap gap-1">
                {(product.specifications.length ? product.specifications : [product.application])
                  .slice(0, 3)
                  .map((s) => (
                    <span
                      key={s}
                      className="rounded-sm border border-[#E5E7EB] bg-[#F8F9FB] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#5A5D66]"
                    >
                      {s}
                    </span>
                  ))}
              </dd>
            </div>
          </>
        )}
      </dl>

      <div className="flex gap-2 border-t border-[#EDEEF1] p-2.5">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="inline-flex h-9 flex-1 items-center justify-center rounded border border-[#D7DAE0] text-[10px] font-extrabold uppercase tracking-wider text-[#202C70] transition-colors hover:border-[#202C70]"
        >
          Ficha
        </button>
        <button
          type="button"
          onClick={add}
          className={`inline-flex h-9 flex-1 items-center justify-center gap-1 rounded text-[10px] font-extrabold uppercase tracking-wider text-white transition-colors ${
            added ? 'bg-emerald-600' : 'bg-[#D9252A] hover:bg-[#B81D22]'
          }`}
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> Ok
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Orçar
            </>
          )}
        </button>
      </div>
    </article>
  );
};
