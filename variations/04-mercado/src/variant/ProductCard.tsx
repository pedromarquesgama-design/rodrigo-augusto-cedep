import React, { useState } from 'react';
import { Heart, Plus, Check } from 'lucide-react';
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
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white transition-all duration-200 hover:border-[#202C70]/40 hover:shadow-card-hover">
      <div className="relative bg-[#F8F9FB]">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="flex h-[150px] w-full items-center justify-center px-4 pt-3"
          aria-label={`Abrir ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>

        <span className="absolute left-2 top-2 rounded bg-white/90 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-[#17191D] backdrop-blur">
          {product.brand}
        </span>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={fav}
          aria-label={fav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            fav ? 'bg-white text-[#D9252A]' : 'bg-white/80 text-[#9BA0AA] hover:text-[#D9252A]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>

        {product.isOpportunity && (
          <span className="absolute bottom-2 left-2 rounded bg-[#D9252A] px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-white">
            {product.opportunityLabel || 'Oportunidade'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-2.5">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="line-clamp-2 min-h-[34px] text-left text-[12px] font-bold leading-snug text-[#17191D] hover:text-[#202C70]"
        >
          {product.name}
        </button>

        <div className="mt-1.5 flex flex-wrap gap-1">
          {product.viscosities.slice(0, 2).map((v) => (
            <span
              key={v}
              className="rounded-sm border border-[#E5E7EB] bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#202C70]"
            >
              {v}
            </span>
          ))}
          {!product.viscosities.length && (
            <span className="rounded-sm bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-[9px] text-[#5A5D66]">
              {product.packaging}
            </span>
          )}
        </div>

        <div className="mt-auto pt-2.5">
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#16A34A]">
              Sob consulta
            </span>
            <span className="font-mono text-[9px] text-[#9BA0AA]">{product.code}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!variation) return;
              addToCart(product, variation, 1);
              setAdded(true);
              setTimeout(() => setAdded(false), 1200);
            }}
            className={`inline-flex h-8 w-full items-center justify-center gap-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider text-white transition-colors ${
              added ? 'bg-emerald-600' : 'bg-[#D9252A] hover:bg-[#B81D22]'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" /> Adicionado
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" aria-hidden="true" /> Orçar
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
