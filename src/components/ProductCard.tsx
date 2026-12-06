import React, { useState } from 'react';
import { ShoppingCart, Eye, Check, ChevronRight } from 'lucide-react';
import { Product, ProductVariation } from '../types/product';
import { useShop } from '../context/ShopContext';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  preferredVariation?: ProductVariation;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  preferredVariation,
  compact = false,
}) => {
  const { addToCart, setSelectedProduct } = useShop();

  const selectedVar = preferredVariation || product.variations[0];
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedVar, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group bg-white rounded-xl border border-[#E5E7EB] hover:border-[#202C70]/45 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col overflow-hidden">
      {/* Top Image Stage */}
      <div className="relative border-b border-[#E5E7EB]/80">
        {/* Top Badges */}
        <div
          className={`absolute z-20 flex flex-wrap gap-1 max-w-[72%] ${
            compact ? 'top-1.5 left-1.5 sm:top-2.5 sm:left-2.5' : 'top-2.5 left-2.5 gap-1.5 max-w-[78%]'
          }`}
        >
          <span
            className={`rounded bg-[#202C70] text-white font-extrabold uppercase tracking-wider shadow-xs truncate max-w-full ${
              compact ? 'px-1.5 py-0.5 text-[8px] sm:px-2 sm:text-[10px]' : 'px-2 py-0.5 text-[10px]'
            }`}
          >
            {product.brand}
          </span>
          {product.isOpportunity && (
            <span
              className={`rounded bg-[#D9252A] text-white font-bold uppercase tracking-wider shadow-xs ${
                compact ? 'hidden sm:inline-block px-2 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[10px]'
              }`}
            >
              {product.opportunityLabel || 'Destaque'}
            </span>
          )}
        </div>

        {/* Top-Right Action Buttons (Quick Details) */}
        <div
          className={`absolute z-20 flex flex-col gap-1.5 ${
            compact ? 'top-1.5 right-1.5 sm:top-2 sm:right-2' : 'top-2 right-2'
          }`}
        >
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className={`rounded-lg bg-white/90 hover:bg-white border border-[#E5E7EB] shadow-xs flex items-center justify-center text-[#202C70] transition-colors cursor-pointer ${
              compact ? 'w-6 h-6 sm:w-9 sm:h-9' : 'w-9 h-9'
            }`}
            aria-label={`Ver detalhes técnicos de ${product.brand} ${product.name}`}
            title="Ver detalhes técnicos"
          >
            <Eye className={compact ? 'w-3 h-3 sm:w-4 sm:h-4' : 'w-4 h-4'} aria-hidden="true" />
          </button>
        </div>

        {/* Clickable Product Image */}
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#202C70] cursor-pointer"
          aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
        >
          <ProductVisual
            product={product}
            selectedVariation={selectedVar}
            selectedVariationLabel={selectedVar?.label}
            size="md"
            className={compact ? '!h-32 sm:!h-48 !p-2 sm:!p-2.5' : ''}
          />
        </button>

        {/* Bottom-Right Viscosity or Packaging Overlay */}
        {product.viscosities.length > 0 && (
          <div
            className={`absolute z-20 flex flex-wrap justify-end gap-1 pointer-events-none ${
              compact ? 'bottom-1 right-1 sm:bottom-2 sm:right-2.5' : 'bottom-2 right-2.5'
            }`}
          >
            {product.viscosities.slice(0, 3).map((v) => (
              <span
                key={v}
                className={`rounded bg-[#17191D]/90 text-white font-mono font-bold ${
                  compact ? 'px-1 py-0.5 text-[8px] sm:px-1.5 sm:text-[10px]' : 'px-1.5 py-0.5 text-[10px]'
                }`}
              >
                {v}
              </span>
            ))}
            {product.viscosities.length > 3 && (
              <span className="px-1.5 py-0.5 rounded bg-[#17191D]/90 text-amber-300 font-mono text-[10px] font-bold">
                +{product.viscosities.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div
        className={`flex-1 flex flex-col justify-between ${
          compact ? 'p-2 sm:p-4 gap-2 sm:gap-3' : 'p-4 gap-3'
        }`}
      >
        <div className="min-w-0">
          {/* Category & Code */}
          <div
            className={`flex items-center justify-between gap-1 text-[#737780] font-medium mb-1 ${
              compact ? 'text-[9px] sm:text-[11px]' : 'text-[11px] gap-2'
            }`}
          >
            <span className="truncate">{product.categoryName}</span>
            <span className="font-mono text-[9px] sm:text-[10px] text-slate-400 shrink-0">
              {product.code}
            </span>
          </div>

          {/* Product Name */}
          <h3
            className={`font-extrabold text-[#17191D] leading-snug group-hover:text-[#202C70] transition-colors ${
              compact ? 'text-xs sm:text-[15px]' : 'text-sm sm:text-[15px]'
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              title={`${product.brand} ${product.name}`}
              className="w-full line-clamp-2 text-left hover:underline focus:outline-none cursor-pointer"
            >
              {product.brand} {product.name}
            </button>
          </h3>

          {/* Short Description */}
          <p
            className={`text-xs text-[#737780] line-clamp-2 mt-1.5 leading-relaxed ${
              compact ? 'hidden sm:block' : ''
            }`}
          >
            {product.description}
          </p>

          {/* Technical Specifications Tags */}
          {product.specifications.length > 0 && (
            <div className={`flex flex-wrap gap-1 mt-2.5 ${compact ? 'hidden sm:flex' : ''}`}>
              {product.specifications.slice(0, 3).map((spec) => (
                <span
                  key={spec}
                  className="px-2 py-0.5 rounded bg-[#F4F5F7] text-[#17191D] border border-[#E5E7EB] text-[10px] font-semibold"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* CTA Footer */}
        <div className={compact ? 'pt-2 sm:pt-2.5 border-t border-[#E5E7EB]' : 'pt-2.5 border-t border-[#E5E7EB]'}>
          {/* Primary Add to Cart CTA */}
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full rounded-xl font-extrabold uppercase tracking-wide flex items-center justify-between transition-all cursor-pointer ${
              compact
                ? 'h-9 sm:h-11 px-2.5 sm:px-3.5 text-[10px] sm:text-xs gap-1.5 sm:gap-2'
                : 'h-11 px-3.5 text-xs gap-2'
            } ${justAdded ? 'bg-emerald-600 text-white shadow-sm' : 'btn-add-cart'}`}
          >
            {justAdded ? (
              <>
                <Check className={compact ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0' : 'w-4 h-4 shrink-0'} aria-hidden="true" />
                {compact ? (
                  <>
                    <span className="sm:hidden truncate">Adicionado</span>
                    <span className="hidden sm:inline truncate">ADICIONADO AO CARRINHO</span>
                  </>
                ) : (
                  <span className="truncate">ADICIONADO AO CARRINHO</span>
                )}
                <span className={compact ? 'w-3.5 sm:w-4 shrink-0' : 'w-4 shrink-0'} aria-hidden="true" />
              </>
            ) : (
              <>
                <ShoppingCart className={compact ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0' : 'w-4 h-4 shrink-0'} aria-hidden="true" />
                {compact ? (
                  <>
                    <span className="sm:hidden truncate">Adicionar</span>
                    <span className="hidden sm:inline truncate">ADICIONAR AO CARRINHO</span>
                  </>
                ) : (
                  <span className="truncate">ADICIONAR AO CARRINHO</span>
                )}
                <ChevronRight className={compact ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0' : 'w-4 h-4 shrink-0'} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

