import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { ProductVisual } from '../components/ProductVisual';
import { CategoryIcon } from '../components/CategoryIcon';

interface HeroProps {
  onSelectCategory: (id: string | null) => void;
  onOpenCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onOpenCatalog }) => {
  const { products, setSelectedProduct, addToCart } = useShop();
  const spotlight = useMemo(() => {
    const flagged = products.filter((p) => p.featured);
    return (flagged.length > 0 ? flagged : products).slice(0, 3);
  }, [products]);
  const [active, setActive] = useState(0);
  const product = spotlight[active];

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#101218] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 78% 40%, rgba(32,44,112,0.55), transparent 65%), radial-gradient(ellipse 60% 50% at 15% 90%, rgba(217,37,42,0.18), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-4 pb-0 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-16">
        <div className="min-w-0 pb-10 lg:col-span-5 lg:pb-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9252A]" aria-hidden="true" />
            Vitrine CEDEP · desde 1982
          </p>

          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-balance sm:text-6xl lg:text-[4.4rem]">
            O catálogo que parece uma vitrine.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-300">
            As marcas que o balcão confia, apresentadas como você escolhe: pela embalagem, pela
            aplicação e pela especificação. Toque em qualquer produto para ver a ficha completa.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#D9252A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#B81D22]"
            >
              Explorar catálogo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Pedir orçamento
            </a>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Disponibilidade e valores confirmados pela equipe no WhatsApp.
          </p>
        </div>

        <div className="relative min-w-0 lg:col-span-7">
          {product && (
            <div className="relative">
              <div className="relative mx-auto flex h-[320px] max-w-[560px] items-center justify-center overflow-hidden rounded-t-[28px] border border-white/10 bg-gradient-to-br from-[#F8F9FC] via-[#EEF1F8] to-[#DDE3F0] sm:h-[420px]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 55% 45% at 50% 58%, rgba(255,255,255,0.95), transparent 70%)',
                  }}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="relative z-10 w-full max-w-md px-6"
                  aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
                >
                  <ProductVisual product={product} selectedVariation={product.variations[0]} size="lg" />
                </button>

                <span className="absolute left-5 top-5 rounded-full bg-[#17191D] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                  {product.brand}
                </span>
                <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] font-bold text-[#202C70] backdrop-blur">
                  {product.viscosities[0] || product.productType}
                </span>
              </div>

              <div className="mx-auto max-w-[560px] rounded-b-[20px] border-x border-b border-white/10 bg-white p-4 text-[#17191D] shadow-2xl sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-extrabold leading-tight">{product.name}</h2>
                    <p className="mt-0.5 text-xs text-[#737780]">
                      {product.categoryName} · {product.packaging}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#17191D] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-[#202C70]"
                  >
                    Ver ficha
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {product.specifications.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5A5D66]"
                    >
                      {s}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const v = product.variations[0];
                      if (v) addToCart(product, v, 1);
                    }}
                    className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full bg-[#D9252A] px-3 text-[10px] font-extrabold uppercase tracking-wider text-white hover:bg-[#B81D22]"
                  >
                    Adicionar
                  </button>
                </div>

                <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Destaques">
                  {spotlight.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      onClick={() => setActive(i)}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        i === active ? 'bg-[#D9252A]' : 'bg-[#E5E7EB] hover:bg-[#C3C7CF]'
                      }`}
                      aria-label={`Destaque ${i + 1}: ${p.name}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] items-center gap-2 overflow-x-auto px-4 py-3.5 sm:px-6 lg:px-8">
          <span className="shrink-0 pr-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
            Ir para
          </span>
          {CATEGORIES.slice(0, 8).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c.id)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              <CategoryIcon iconName={c.iconName} className="h-3.5 w-3.5" />
              {c.shortName}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
