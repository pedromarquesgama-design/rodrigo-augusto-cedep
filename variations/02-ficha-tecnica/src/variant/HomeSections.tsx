import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { MAIN_BRANDS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';

interface SectionProps {
  onSelectCategory: (id: string | null) => void;
}

export const CategoryIndex: React.FC<SectionProps> = ({ onSelectCategory }) => {
  const { products } = useShop();
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1));
    return map;
  }, [products]);

  return (
    <section id="departamentos" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#17191D] pb-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D9252A]">
              Índice 01
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-2xl">
              Famílias de produto
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202C70] hover:text-[#D9252A]"
          >
            Abrir catálogo completo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-x-10 sm:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex items-center gap-3 border-b border-[#E5E7EB] py-3 text-left transition-colors hover:bg-[#F8F9FB]"
            >
              <span className="w-6 shrink-0 font-mono text-[11px] font-bold text-[#9BA0AA]">
                {cat.number}
              </span>
              <CategoryIcon
                iconName={cat.iconName}
                className="h-4 w-4 shrink-0 text-[#202C70]"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-[#17191D] group-hover:text-[#202C70]">
                  {cat.name}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[10px] text-[#737780]">
                  {cat.featuredSpecs.join(' · ')}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums text-[#202C70]">
                {counts.get(cat.id) || 0}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-[#C3C7CF] transition-colors group-hover:text-[#D9252A]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ConsultedTable: React.FC = () => {
  const { products, setSelectedProduct } = useShop();
  const rows = useMemo(() => {
    const flagged = products.filter((p) => p.mostSearched || p.featured);
    return (flagged.length > 0 ? flagged : products).slice(0, 9);
  }, [products]);

  return (
    <section id="destaques" className="bg-[#F4F5F7] py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#17191D] pb-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D9252A]">
              Índice 02
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-2xl">
              Mais consultados no balcão
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#737780]">
            código · produto · SAE · embalagem
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#D7DAE0] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DAE0] bg-[#F8F9FB] font-mono text-[10px] uppercase tracking-[0.1em] text-[#737780]">
                  <th className="px-4 py-2.5 font-bold">Código</th>
                  <th className="px-4 py-2.5 font-bold">Produto</th>
                  <th className="px-4 py-2.5 font-bold">Marca</th>
                  <th className="px-4 py-2.5 font-bold">SAE</th>
                  <th className="px-4 py-2.5 font-bold">Embalagem</th>
                  <th className="px-4 py-2.5 text-right font-bold">Ficha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDEEF1]">
                {rows.map((p) => (
                  <tr key={p.id} className="group transition-colors hover:bg-[#F8F9FB]">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-[#737780]">
                      {p.code}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(p)}
                        className="text-left text-[13px] font-bold text-[#17191D] group-hover:text-[#202C70]"
                      >
                        {p.name}
                      </button>
                      <span className="block text-[11px] text-[#737780]">{p.categoryName}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#17191D]">
                      {p.brand}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {p.viscosities.slice(0, 2).map((v) => (
                        <span
                          key={v}
                          className="mr-1 inline-block rounded border border-[#D7DAE0] bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#202C70]"
                        >
                          {v}
                        </span>
                      ))}
                      {!p.viscosities.length && (
                        <span className="font-mono text-[11px] text-[#9BA0AA]">—</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-[#5A5D66]">
                      {p.packaging}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(p)}
                        className="inline-flex h-8 items-center gap-1 rounded border border-[#D7DAE0] bg-white px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-[#202C70] transition-colors hover:border-[#202C70] hover:bg-[#202C70] hover:text-white"
                      >
                        Abrir
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export const BrandIndex: React.FC<{ onSelectBrand: (brand: string) => void }> = ({ onSelectBrand }) => {
  const { products } = useShop();
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.brand, (map.get(p.brand) || 0) + 1));
    return map;
  }, [products]);

  const brands = useMemo(() => {
    const set = new Set<string>(MAIN_BRANDS.map((b) => b.name));
    products.forEach((p) => set.add(p.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [products]);

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#17191D]">
            Marcas no balcão
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#737780]">
            {brands.length} fabricantes
          </span>
        </div>
        <div className="flex flex-wrap gap-px overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#E5E7EB]">
          {brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => onSelectBrand(b)}
              className="flex items-center justify-between gap-4 bg-white px-4 py-3 text-left transition-colors hover:bg-[#F8F9FB]"
            >
              <span className="text-xs font-bold text-[#17191D]">{b}</span>
              <span className="font-mono text-[10px] tabular-nums text-[#9BA0AA]">
                {counts.get(b) || 0}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ServiceBand: React.FC<{ onOpenCatalog: () => void }> = ({ onOpenCatalog }) => (
  <section className="border-y border-[#E5E7EB] bg-[#F4F5F7] py-10 sm:py-12">
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-px overflow-hidden rounded-lg border border-[#D7DAE0] bg-[#D7DAE0] sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            t: 'Especificação conferida',
            d: 'A equipe valida norma, viscosidade e aplicação antes de fechar o orçamento.',
          },
          {
            icon: Truck,
            t: 'Retirada ou entrega',
            d: 'Condições combinadas direto com a equipe, para pessoa física ou frota.',
          },
          {
            icon: MessageCircle,
            t: 'Resposta pelo WhatsApp',
            d: 'Envie a lista do que precisa e receba disponibilidade e valores.',
          },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="bg-white p-5">
            <Icon className="h-5 w-5 text-[#202C70]" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-extrabold text-[#17191D]">{t}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#737780]">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-[#737780]">
          Precisa de uma lista recorrente para oficina ou frota? A CEDEP monta o orçamento.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#202C70] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-[#182157]"
          >
            Montar lista
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <a
            href={buildGeneralInquiryWhatsAppUrl('orçamento recorrente para oficina ou frota')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#16A34A] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-[#15803D]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>
);
