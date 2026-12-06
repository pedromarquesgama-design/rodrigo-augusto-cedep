import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye, Check, Layers } from 'lucide-react';
import { Product, ProductVariation } from '../types/product';
import { useShop } from '../context/ShopContext';
import { ProductVisual } from '../components/ProductVisual';

interface ProductCardProps {
  product: Product;
  preferredVariation?: ProductVariation;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, preferredVariation }) => {
  const { addToCart, toggleFavorite, isFavorite, setSelectedProduct } = useShop();

  const [userVariationId, setUserVariationId] = useState<string | null>(null);
  const selectedVar =
    product.variations.find((v) => v.id === userVariationId) ||
    preferredVariation ||
    product.variations[0];

  const [justAdded, setJustAdded] = useState(false);
  const fav = isFavorite(product.id);
  const hasMultipleVariations = product.variations.length > 1;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedVar) return;
    addToCart(product, selectedVar, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202C70]/40 hover:shadow-card-hover">
      <div className="relative bg-gradient-to-b from-white to-[#F8FAFC]">
        <span className="absolute left-2.5 top-2.5 z-20 rounded bg-[#202C70] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
          {product.brand}
        </span>
        {product.isOpportunity && (
          <span className="absolute left-2.5 top-9 z-20 rounded bg-[#D9252A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {product.opportunityLabel || 'Oportunidade'}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={fav ? `Remover ${product.brand} ${product.name} dos favoritos` : `Salvar ${product.brand} ${product.name} nos favoritos`}
          aria-pressed={fav}
          className={`absolute right-2.5 top-2.5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border shadow-xs transition-colors ${
            fav
              ? 'border-[#D9252A] bg-[#FEF2F2] text-[#D9252A]'
              : 'border-[#E5E7EB] bg-white/90 text-[#737780] hover:text-[#D9252A]'
          }`}
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#202C70]"
          aria-label={`Abrir ficha técnica de ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={selectedVar} size="md" />
        </button>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="absolute inset-x-2.5 bottom-2.5 z-20 hidden h-9 items-center justify-center gap-1.5 rounded-lg bg-[#17191D] text-[11px] font-bold uppercase tracking-wider text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 sm:flex"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Ver ficha técnica
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-medium text-[#737780]">
            <span className="truncate">{product.categoryName}</span>
            <span className="shrink-0 font-mono text-[10px] text-slate-400">{product.code}</span>
          </div>

          <h3 className="text-[15px] font-extrabold leading-snug text-[#17191D] transition-colors group-hover:text-[#202C70]">
            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              className="cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#202C70] focus-visible:ring-offset-2"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#737780]">
            {product.description}
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1">
            {(product.viscosities.length ? product.viscosities : product.specifications)
              .slice(0, 3)
              .map((spec) => (
                <span
                  key={spec}
                  className="rounded border border-[#E5E7EB] bg-[#F4F5F7] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#17191D]"
                >
                  {spec}
                </span>
              ))}
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[#E5E7EB] pt-2.5">
          <div>
            <label
              htmlFor={`v1-var-${product.id}`}
              className="mb-1 flex items-center gap-1 text-[11px] font-bold text-[#202C70]"
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>
                {hasMultipleVariations
                  ? `Variação (${product.variations.length})`
                  : 'Especificação'}
              </span>
            </label>

            {product.variations.length <= 3 ? (
              <div className="flex flex-wrap gap-1">
                {product.variations.map((v) => {
                  const isSel = selectedVar?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setUserVariationId(v.id)}
                      className={`max-w-full truncate rounded border px-2 py-1 text-[11px] font-bold transition-all ${
                        isSel
                          ? 'border-[#202C70] bg-[#202C70] text-white'
                          : 'border-[#E5E7EB] bg-[#F4F5F7] text-[#17191D] hover:bg-[#EEF1FA]'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <select
                id={`v1-var-${product.id}`}
                value={selectedVar?.id}
                onChange={(e) => setUserVariationId(e.target.value)}
                className="h-9 w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 text-xs font-bold text-[#17191D] focus:border-[#202C70] focus:bg-white focus:outline-none"
              >
                {product.variations.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-xs font-extrabold uppercase tracking-wider transition-all ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#D9252A] text-white hover:bg-[#B81D22] active:scale-[0.99]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Adicionado ao orçamento
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Adicionar ao orçamento
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
