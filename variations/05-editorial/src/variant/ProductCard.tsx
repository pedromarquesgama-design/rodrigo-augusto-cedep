import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Product } from '../types/product';
import { useShop } from '../context/ShopContext';
import { ProductVisual } from '../components/ProductVisual';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart, setSelectedProduct } = useShop();
  const variation = product.variations[0];

  return (
    <article className="group">
      <div className="relative flex h-[240px] items-center justify-center overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-br from-white to-[#EDEFF4] sm:h-[270px]">
        <span className="absolute left-0 top-2 font-mono text-[10px] font-bold text-[#9BA0AA]">
          {typeof index === 'number' ? String(index).padStart(2, '0') : product.code}
        </span>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="w-full max-w-[240px] px-6"
          aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>
        <span className="absolute right-0 top-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#202C70]">
          {product.brand}
        </span>
        <button
          type="button"
          onClick={() => variation && addToCart(product, variation, 1)}
          aria-label={`Adicionar ${product.name} ao orçamento`}
          className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-[#17191D] text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="pt-2.5">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#D9252A]">
          {product.categoryName}
        </p>
        <h3 className="mt-1 text-[15px] font-extrabold leading-snug text-[#17191D]">
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="text-left hover:text-[#202C70]"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1 font-mono text-[10px] text-[#737780]">
          {product.viscosities.slice(0, 2).join(' · ') || product.productType} · {product.packaging}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-[#E5E7EB] pt-1.5">
          <button
            type="button"
            onClick={() => variation && addToCart(product, variation, 1)}
            className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D9252A] hover:underline"
          >
            Orçar
          </button>
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#202C70] hover:text-[#D9252A]"
          >
            Ficha
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
