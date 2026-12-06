import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Flame, MessageCircle, Plus } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { MAIN_BRANDS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Product } from '../types/product';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductVisual } from '../components/ProductVisual';

const DealsCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setSelectedProduct, addToCart } = useShop();
  const variation = product.variations[0];

  return (
    <article className="group w-[176px] shrink-0 snap-start overflow-hidden rounded-lg border border-[#E5E7EB] bg-white transition-shadow hover:shadow-card-hover sm:w-[196px]">
      <div className="relative">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="flex h-[150px] w-full items-center justify-center bg-[#F8F9FB] px-4 pt-3"
          aria-label={`Abrir ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>
        {(product.isOpportunity || product.mostSearched) && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-[#D9252A] px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-white">
            <Flame className="h-2.5 w-2.5" aria-hidden="true" />
            {product.isOpportunity ? product.opportunityLabel || 'Oportunidade' : 'Mais buscado'}
          </span>
        )}
        <button
          type="button"
          onClick={() => variation && addToCart(product, variation, 1)}
          aria-label={`Adicionar ${product.name} ao orçamento`}
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#D9252A] text-white shadow-sm transition-transform hover:scale-105"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="p-2.5">
        <p className="font-mono text-[9px] uppercase tracking-wider text-[#9BA0AA]">{product.brand}</p>
        <h3 className="mt-0.5 line-clamp-2 min-h-[32px] text-[12px] font-bold leading-snug text-[#17191D]">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-1">
          <span className="truncate font-mono text-[10px] text-[#5A5D66]">
            {product.viscosities[0] || product.packaging}
          </span>
          <span className="shrink-0 text-[10px] font-extrabold uppercase text-[#16A34A]">
            Sob consulta
          </span>
        </div>
      </div>
    </article>
  );
};

export const DealsRail: React.FC<{ onOpenCatalog: () => void }> = ({ onOpenCatalog }) => {
  const { products } = useShop();
  const deals = useMemo(() => {
    const flagged = products.filter((p) => p.isOpportunity || p.mostSearched);
    const fill = products.filter((p) => p.featured && !flagged.includes(p));
    const merged = [...flagged, ...fill];
    return (merged.length > 0 ? merged : products).slice(0, 10);
  }, [products]);

  return (
    <section id="destaques" className="bg-white py-5">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded bg-[#FEF2F2] text-[#D9252A]">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold leading-none text-[#17191D]">
                Ofertas do balcão
              </h2>
              <p className="mt-1 text-[11px] text-[#737780]">
                Condições e disponibilidade confirmadas no WhatsApp.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#202C70] hover:text-[#D9252A]"
          >
            Ver mais
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {deals.map((p) => (
            <DealsCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const DepartmentGrid: React.FC<{ onSelectCategory: (id: string | null) => void }> = ({
  onSelectCategory,
}) => {
  const { products } = useShop();
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1));
    return map;
  }, [products]);

  return (
    <section id="departamentos" className="bg-[#F4F5F7] py-6 sm:py-8">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-extrabold text-[#17191D]">Departamentos</h2>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="text-[11px] font-bold text-[#202C70] hover:text-[#D9252A]"
          >
            Ver tudo
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c.id)}
              className="group flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white p-3 text-left transition-colors hover:border-[#202C70]/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#EEF1FA] text-[#202C70] group-hover:bg-[#202C70] group-hover:text-white">
                <CategoryIcon iconName={c.iconName} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-bold text-[#17191D]">
                  {c.shortName}
                </span>
                <span className="block font-mono text-[10px] text-[#9BA0AA]">
                  {counts.get(c.id) || 0} itens
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const BrandTicker: React.FC<{ onSelectBrand: (brand: string) => void }> = ({
  onSelectBrand,
}) => {
  const { products } = useShop();
  const brands = useMemo(() => {
    const set = new Set<string>(MAIN_BRANDS.map((b) => b.name));
    products.forEach((p) => set.add(p.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [products]);

  return (
    <section className="border-y border-[#E5E7EB] bg-white py-4">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9BA0AA]">
          Marcas
        </span>
        <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
          {brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => onSelectBrand(b)}
              className="shrink-0 rounded-full border border-[#E5E7EB] px-3 py-1.5 text-[11px] font-bold text-[#17191D] transition-colors hover:border-[#202C70] hover:text-[#202C70]"
            >
              {b}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HelpStrip: React.FC = () => (
  <section className="bg-[#202C70] py-6 text-white">
    <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
      <div>
        <h2 className="text-base font-extrabold sm:text-lg">
          Compra para oficina ou frota? Tem condição especial.
        </h2>
        <p className="mt-0.5 text-xs text-blue-100/70">
          Listas recorrentes, embalagens fechadas e atendimento dedicado.
        </p>
      </div>
      <div className="flex gap-2">
        <a
          href={buildGeneralInquiryWhatsAppUrl('condição especial para oficina ou frota')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Falar com vendas
        </a>
        <a
          href="tel:+5573991999147"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 px-4 text-[11px] font-extrabold uppercase tracking-wider text-white hover:border-white/60"
        >
          Ligar
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);
