import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { Product, ProductVariation } from '../types/product';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { ProductVisual } from '../components/ProductVisual';

interface SectionProps {
  onSelectCategory: (id: string | null) => void;
}

const RailCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setSelectedProduct, addToCart } = useShop();
  const variation: ProductVariation | undefined = product.variations[0];

  return (
    <article className="group w-[240px] shrink-0 snap-start sm:w-[268px]">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] to-[#F1F3F8]">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="flex h-[220px] w-full items-center justify-center px-5 pt-4 sm:h-[248px]"
          aria-label={`Abrir ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#17191D] backdrop-blur">
          {product.brand}
        </span>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#17191D] text-white opacity-0 transition-all duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          aria-label={`Ver ficha de ${product.name}`}
          tabIndex={-1}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2.5 px-0.5">
        <h3 className="truncate text-[13px] font-extrabold text-[#17191D]">{product.name}</h3>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] text-[#737780]">
            {product.viscosities[0] || product.productType}
          </span>
          <button
            type="button"
            onClick={() => variation && addToCart(product, variation, 1)}
            className="shrink-0 rounded-full border border-[#D9252A] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#D9252A] transition-colors hover:bg-[#D9252A] hover:text-white"
          >
            Orçar
          </button>
        </div>
      </div>
    </article>
  );
};

export const CategoryGallery: React.FC<SectionProps> = ({ onSelectCategory }) => {
  const { products } = useShop();

  const cards = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        lead: products.find((p) => p.categoryId === cat.id && p.featured) ||
          products.find((p) => p.categoryId === cat.id),
        count: products.filter((p) => p.categoryId === cat.id).length,
      }))
        .sort((a, b) => Number(b.count > 0) - Number(a.count > 0))
        .slice(0, 6),
    [products]
  );

  return (
    <section id="departamentos" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D9252A]">
              Vitrines
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-[#17191D] sm:text-3xl">
              Entre por onde você reconhece
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#202C70] hover:text-[#D9252A]"
          >
            Ver tudo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {cards.map(({ cat, lead, count }) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group relative flex h-[190px] flex-col justify-end overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#F8F9FC] to-[#E6EAF3] p-4 text-left transition-transform duration-300 hover:-translate-y-0.5 sm:h-[230px]"
            >
              {lead && (
                <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center opacity-95 transition-transform duration-500 group-hover:scale-105">
                  <div className="h-40 w-40 overflow-hidden sm:h-48 sm:w-48">
                    <ProductVisual product={lead} size="md" />
                  </div>
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="font-mono text-[10px] font-bold text-[#9BA0AA]">
                  {cat.number} · {count} itens
                </span>
                <h3 className="mt-0.5 text-sm font-extrabold leading-tight text-[#17191D] sm:text-base">
                  {cat.name}
                </h3>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#D9252A]">
                  Abrir vitrine
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SpotlightRails: React.FC<SectionProps> = ({ onSelectCategory }) => {
  const { products } = useShop();

  const rails = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        items: products.filter((p) => p.categoryId === cat.id).slice(0, 8),
      }))
        .filter((r) => r.items.length >= 3)
        .slice(0, 4),
    [products]
  );

  return (
    <section id="destaques" className="bg-[#F4F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:px-6 lg:px-8">
        {rails.map(({ cat, items }) => (
          <div key={cat.id}>
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-xl">
                  {cat.name}
                </h2>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#737780]">{cat.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#202C70] hover:text-[#D9252A]"
              >
                Ver {cat.shortName}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:gap-4 sm:px-0">
              {items.map((p) => (
                <RailCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const GalleryBand: React.FC<{ onOpenCatalog: () => void }> = ({ onOpenCatalog }) => (
  <section className="relative overflow-hidden bg-[#202C70] py-14 text-white">
    <div
      className="pointer-events-none absolute inset-0 opacity-40"
      style={{
        background:
          'radial-gradient(ellipse 50% 70% at 85% 20%, rgba(217,37,42,0.55), transparent 60%)',
      }}
      aria-hidden="true"
    />
    <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/60">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Curadoria do balcão
          </p>
          <h2 className="mt-3 max-w-lg text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
            Não sabe qual escolher? A gente indica pelo seu motor.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-100/80">
            Conte o veículo e o uso no WhatsApp. A equipe responde com a especificação correta,
            disponibilidade e valores.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold text-[#202C70] hover:bg-[#EEF1FA]"
          >
            Ver catálogo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={buildGeneralInquiryWhatsAppUrl('indicação de produto pelo veículo')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 text-sm font-extrabold text-white hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar com a equipe
          </a>
        </div>
      </div>
    </div>
  </section>
);
