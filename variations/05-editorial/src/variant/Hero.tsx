import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { ProductVisual } from '../components/ProductVisual';

interface HeroProps {
  onSelectCategory: (id: string | null) => void;
  onOpenCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onOpenCatalog }) => {
  const { products, setSelectedProduct } = useShop();
  const feature = useMemo(
    () => products.filter((p) => p.featured).slice(0, 1)[0] || products[0],
    [products]
  );

  return (
    <section id="inicio" className="border-b border-[#17191D] bg-white">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] py-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#17191D]">
            CEDEP · Lubrificantes
          </p>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#737780] sm:block">
            Edição contínua · desde 1982
          </p>
          <a
            href={buildGeneralInquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#16A34A] hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <div className="grid gap-8 py-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#D9252A]">
              Catálogo automotivo · Rodrigo Augusto
            </p>
            <h1 className="mt-3 text-[2.7rem] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#17191D] sm:text-6xl lg:text-[5.2rem]">
              O óleo certo
              <br />
              tem nome,
              <br />
              <span className="text-[#202C70]">norma e balcão.</span>
            </h1>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <p className="text-sm leading-relaxed text-[#5A5D66]">
                Quatro décadas de atendimento técnico em Feira de Santana. Aqui você encontra a
                especificação certa e monta o orçamento sem preço inventado.
              </p>
              <div className="border-l-2 border-[#D9252A] pl-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#17191D]">
                  Como funciona
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#737780]">
                  Escolha os itens, envie a lista pelo WhatsApp e receba disponibilidade e valores
                  da equipe.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-[#17191D] px-6 text-sm font-bold text-white transition-colors hover:bg-[#202C70]"
              >
                Ler o catálogo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className="inline-flex h-12 items-center gap-2 border-b-2 border-[#17191D] px-1 text-sm font-bold text-[#17191D] transition-colors hover:border-[#D9252A] hover:text-[#D9252A]"
              >
                Ver índices
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            {feature && (
              <figure className="relative">
                <div className="relative flex h-[280px] items-center justify-center overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-gradient-to-br from-[#F4F5F7] to-[#E4E7EF] sm:h-[340px]">
                  <span className="absolute left-4 top-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#737780]">
                    Destaque da edição
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(feature)}
                    className="w-full max-w-[300px] px-6"
                    aria-label={`Abrir ficha de ${feature.name}`}
                  >
                    <ProductVisual product={feature} selectedVariation={feature.variations[0]} size="lg" />
                  </button>
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-[#17191D] pt-2.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9252A]">
                      {feature.brand}
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold leading-snug text-[#17191D]">
                      {feature.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#737780]">
                      {feature.viscosities[0] || feature.productType} · {feature.packaging}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(feature)}
                    className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-[#202C70] hover:text-[#D9252A]"
                  >
                    Ficha ↗
                  </button>
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        <div className="grid border-t border-[#17191D] sm:grid-cols-3">
          {[
            { k: '01', t: 'Catálogo técnico', d: `${products.length} itens organizados por aplicação.` },
            { k: '02', t: 'Atendimento humano', d: 'Indicação conferida por quem vende desde 1982.' },
            { k: '03', t: 'Orçamento no WhatsApp', d: 'Disponibilidade e valores confirmados pela equipe.' },
          ].map((item) => (
            <div key={item.k} className="border-b border-[#E5E7EB] py-4 sm:border-b-0 sm:border-r sm:px-5 sm:last:border-r-0 sm:first:pl-0">
              <span className="font-mono text-[10px] font-bold text-[#D9252A]">{item.k}</span>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#17191D]">
                {item.t}
              </p>
              <p className="mt-0.5 text-xs text-[#737780]">{item.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#17191D] bg-[#17191D]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/70 sm:px-6 lg:px-8">
          <span className="text-white">Nesta edição</span>
          {CATEGORIES.slice(0, 7).map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c.id)}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <span className="font-mono text-[#D9252A]">{String(i + 1).padStart(2, '0')}</span>
              {c.shortName}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
