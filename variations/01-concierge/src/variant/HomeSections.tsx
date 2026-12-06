import React, { useMemo } from 'react';
import { ArrowRight, MessageCircle, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductCard } from './ProductCard';

interface DepartmentsProps {
  onSelectCategory: (id: string | null) => void;
}

export const Departments: React.FC<DepartmentsProps> = ({ onSelectCategory }) => {
  const { products } = useShop();
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1);
    return map;
  }, [products]);

  return (
    <section id="departamentos" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-3xl">
              Departamentos
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#737780]">
              Quinze famílias de produto organizadas por aplicação. Escolha um departamento para
              filtrar o catálogo na hora.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#202C70] transition-colors hover:text-[#D9252A] sm:self-auto"
          >
            Catálogo completo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex items-center gap-3.5 bg-white p-4 text-left transition-colors hover:bg-[#F8F9FC]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF1FA] text-[#202C70] transition-colors group-hover:bg-[#202C70] group-hover:text-white">
                <CategoryIcon iconName={cat.iconName} className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-[#17191D]">{cat.name}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[#737780]">
                    {String(counts.get(cat.id) || 0).padStart(2, '0')}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-[#737780]">{cat.description}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#C3C7CF] transition-all group-hover:translate-x-0.5 group-hover:text-[#D9252A]" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface FeaturedGridProps {
  onSelectCategory: (id: string | null) => void;
}

export const FeaturedGrid: React.FC<FeaturedGridProps> = ({ onSelectCategory }) => {
  const { products } = useShop();
  const featured = useMemo(() => {
    const flagged = products.filter((p) => p.featured);
    return (flagged.length > 0 ? flagged : products).slice(0, 8);
  }, [products]);
  const opportunities = useMemo(() => products.filter((p) => p.isOpportunity).slice(0, 4), [products]);

  return (
    <section id="destaques" className="bg-[#F4F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-3xl">
              Seleção do balcão
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#737780]">
              Itens que a equipe mais indica para troca, revisão e manutenção no dia a dia.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#202C70] transition-colors hover:text-[#D9252A] sm:self-auto"
          >
            Ver catálogo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {opportunities.length > 0 && (
          <div className="mt-10 rounded-xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#D9252A]">
                  <PackageCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#17191D]">Kits e embalagens econômicas</h3>
                  <p className="text-xs text-[#737780]">Condições sob consulta para frotas e oficinas.</p>
                </div>
              </div>
              <a
                href={buildGeneralInquiryWhatsAppUrl('condições para kits e embalagens econômicas')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Consultar condições
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {opportunities.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export const QuoteBand: React.FC<{ onOpenCatalog: () => void }> = ({ onOpenCatalog }) => (
  <section className="bg-[#17191D] py-12 text-white sm:py-16">
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
            Do catálogo ao orçamento em três passos
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            Você escolhe os itens, envia a lista pelo WhatsApp e a equipe devolve disponibilidade
            e valores. O carrinho fica salvo neste navegador.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#D9252A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#B81D22]"
            >
              Montar meu orçamento
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/25 px-5 text-sm font-bold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <ol className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          {[
            { n: '01', t: 'Escolha', d: 'Filtre por departamento, marca ou viscosidade.' },
            { n: '02', t: 'Envie', d: 'Adicione as variações e envie a lista pelo WhatsApp.' },
            { n: '03', t: 'Receba', d: 'A equipe confirma disponibilidade e valores.' },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <span className="font-mono text-xs font-bold text-[#D9252A]">{s.n}</span>
              <h3 className="mt-2 text-sm font-extrabold text-white">{s.t}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, t: 'Atendimento especializado', d: 'Indicação técnica por aplicação, não por palpite.' },
          { icon: Truck, t: 'Retirada ou entrega', d: 'Condições combinadas direto com a equipe.' },
          { icon: PackageCheck, t: 'B2C e B2B', d: 'Cliente final, frota e oficina no mesmo canal.' },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xs font-bold text-white">{t}</h3>
              <p className="mt-0.5 text-xs text-slate-400">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
