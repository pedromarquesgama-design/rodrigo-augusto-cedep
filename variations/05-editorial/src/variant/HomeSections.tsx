import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, Quote } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { MAIN_BRANDS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Product } from '../types/product';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { ProductVisual } from '../components/ProductVisual';

export const EditorialIndex: React.FC<{ onSelectCategory: (id: string | null) => void }> = ({
  onSelectCategory,
}) => {
  const { products } = useShop();
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1));
    return map;
  }, [products]);

  return (
    <section id="departamentos" className="bg-[#F4F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D9252A]">
              Índice geral
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#17191D] sm:text-4xl">
              Quinze famílias, uma prateleira só.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5A5D66]">
              Do óleo de motor à graxa industrial. Cada família reúne as marcas e especificações
              que o balcão confirma para o seu veículo ou equipamento.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="mt-5 inline-flex items-center gap-1.5 border-b-2 border-[#17191D] pb-0.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#17191D] transition-colors hover:border-[#D9252A] hover:text-[#D9252A]"
            >
              Abrir catálogo completo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8">
            <ol className="border-t border-[#17191D]">
              {CATEGORIES.map((c) => (
                <li key={c.id} className="border-b border-[#D7DAE0]">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(c.id)}
                    className="group flex w-full items-baseline gap-3 py-2.5 text-left sm:gap-5 sm:py-3"
                  >
                    <span className="w-7 shrink-0 font-mono text-[10px] font-bold text-[#9BA0AA] sm:text-[11px]">
                      {c.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-[#17191D] transition-colors group-hover:text-[#202C70] sm:text-base">
                        {c.name}
                      </span>
                      <span className="mt-0.5 hidden truncate font-mono text-[10px] text-[#9BA0AA] sm:block">
                        {c.featuredSpecs.join(' · ')}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#737780]">
                      {counts.get(c.id) || 0}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#C3C7CF] transition-all group-hover:-translate-y-0.5 group-hover:text-[#D9252A]"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ product: Product; index: string }> = ({ product, index }) => {
  const { setSelectedProduct, addToCart } = useShop();
  const variation = product.variations[0];

  return (
    <article className="group">
      <div className="relative flex h-[230px] items-center justify-center overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-gradient-to-br from-white to-[#EDEFF4] sm:h-[260px]">
        <span className="absolute left-3 top-3 font-mono text-[10px] font-bold text-[#9BA0AA]">
          {index}
        </span>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="w-full max-w-[230px] px-6"
          aria-label={`Abrir ficha de ${product.brand} ${product.name}`}
        >
          <ProductVisual product={product} selectedVariation={variation} size="md" />
        </button>
      </div>
      <div className="mt-2.5 border-t border-[#17191D] pt-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#D9252A]">
          {product.brand} · {product.categoryName}
        </p>
        <h3 className="mt-1 text-[15px] font-extrabold leading-snug text-[#17191D]">
          <button type="button" onClick={() => setSelectedProduct(product)} className="text-left hover:text-[#202C70]">
            {product.name}
          </button>
        </h3>
        <p className="mt-1 font-mono text-[10px] text-[#737780]">
          {product.viscosities.slice(0, 2).join(' · ') || product.productType} · {product.packaging}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => variation && addToCart(product, variation, 1)}
            className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D9252A] hover:underline"
          >
            Adicionar ao orçamento
          </button>
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#202C70] hover:text-[#D9252A]"
          >
            Ficha
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export const Selection: React.FC<{ onSelectCategory: (id: string | null) => void }> = ({
  onSelectCategory,
}) => {
  const { products } = useShop();
  const picks = useMemo(() => {
    const flagged = products.filter((p) => p.featured);
    return (flagged.length > 0 ? flagged : products).slice(0, 6);
  }, [products]);

  return (
    <section id="destaques" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#17191D] pb-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D9252A]">
              Seleção da casa
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#17191D] sm:text-3xl">
              O que a equipe indica
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#17191D] hover:text-[#D9252A]"
          >
            Ver catálogo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((p, i) => (
            <FeatureCard key={p.id} product={p} index={String(i + 1).padStart(2, '0')} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const Manifesto: React.FC<{ onOpenCatalog: () => void }> = ({ onOpenCatalog }) => {
  const { products } = useShop();
  const brands = useMemo(() => {
    const set = new Set<string>(MAIN_BRANDS.map((b) => b.name));
    products.forEach((p) => set.add(p.brand));
    return Array.from(set);
  }, [products]);

  return (
    <section className="bg-[#17191D] py-12 text-white sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Quote className="h-8 w-8 text-[#D9252A]" aria-hidden="true" />
            <p className="mt-4 text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] sm:text-3xl">
              “Óleo não se escolhe pelo preço. Se escolhe pela norma, pela aplicação e por quem
              conhece o seu motor.”
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
              Rodrigo Augusto · CEDEP Lubrificantes
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#17191D] hover:bg-[#EEF1FA]"
              >
                Montar orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={buildGeneralInquiryWhatsAppUrl('dúvida sobre especificação')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#16A34A] px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-6">
              <div>
                <p className="font-mono text-3xl font-extrabold text-white">1982</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">
                  Início do balcão
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl font-extrabold text-white">
                  {products.length}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">
                  Itens catalogados
                </p>
              </div>
            </div>

            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              Marcas na prateleira
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {brands.map((b) => (
                <span key={b} className="text-sm font-bold text-white/70">
                  {b}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-lg text-xs leading-relaxed text-white/45">
              Disponibilidade, embalagem e valores são confirmados pela equipe no WhatsApp. O
              catálogo é uma referência técnica, não uma loja de checkout automático.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
