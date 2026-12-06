import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Search, ShieldCheck, Truck, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';

interface HeroProps {
  onSearch: (query: string) => void;
  onSelectCategory: (id: string | null) => void;
  onOpenCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, onSelectCategory, onOpenCatalog }) => {
  const { products } = useShop();
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1));
    return map;
  }, [products]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <section id="inicio" className="bg-[#F4F5F7]">
      <div className="bg-[#D9252A] text-white">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-center gap-2 px-4 text-center text-[11px] font-semibold sm:text-xs">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Orçamento sem compromisso · resposta da equipe pelo WhatsApp
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#17191D] text-white">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 90% at 90% 10%, rgba(32,44,112,0.9), transparent 65%), radial-gradient(ellipse 40% 60% at 5% 100%, rgba(217,37,42,0.35), transparent 60%)',
            }}
            aria-hidden="true"
          />

          <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:p-9">
            <div className="lg:col-span-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
                Rodrigo Augusto · CEDEP Lubrificantes
              </p>
              <h1 className="mt-2 max-w-xl text-[2rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-4xl lg:text-[2.9rem]">
                Tudo para o carro, a moto e a oficina.
              </h1>
              <p className="mt-2.5 max-w-lg text-[13px] leading-relaxed text-slate-300 sm:text-sm">
                15 departamentos, marcas líderes e mais de duas mil opções. Monte a lista e receba
                disponibilidade e valores pelo WhatsApp.
              </p>

              <form onSubmit={submit} className="mt-5 flex max-w-xl gap-2">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar por código, marca ou SAE — ex.: 20W-50"
                    aria-label="Buscar no catálogo"
                    className="h-12 w-full rounded-lg border border-white/10 bg-white pl-10 pr-3 text-sm text-[#17191D] placeholder:text-[#9BA0AA] focus:outline-none focus:ring-4 focus:ring-white/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-lg bg-[#D9252A] px-5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#B81D22]"
                >
                  Buscar
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Especificação conferida
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  Retirada ou entrega
                </span>
                <a
                  href={buildGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#4ADE80] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Falar agora
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:col-span-5">
              {[
                { n: CATEGORIES.length, l: 'Departamentos', to: 'departamentos' },
                { n: products.length, l: 'Itens no catálogo' },
                { n: '1982', l: 'Desde' },
                { n: 'B2C + B2B', l: 'Pessoa física e frota' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 backdrop-blur-sm"
                >
                  <p className="font-mono text-lg font-extrabold leading-none text-white">{s.n}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/45">
                    {s.l}
                  </p>
                </div>
              ))}
              <button
                type="button"
                onClick={onOpenCatalog}
                className="col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white/10 text-[11px] font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white/15"
              >
                Ver catálogo completo
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            {
              id: 'kits-de-revisao',
              kicker: 'Kit pronto',
              title: 'Revisão completa',
              desc: 'Óleo + filtros na mesma lista.',
              tone: 'bg-[#EEF1FA] text-[#202C70]',
            },
            {
              id: 'oleos-pesados-e-engrenagens',
              kicker: 'Frota',
              title: 'Linha pesada',
              desc: 'Baldes, engrenagens e diesel.',
              tone: 'bg-[#17191D] text-white',
            },
            {
              id: 'estetica-automotiva-e-limpeza',
              kicker: 'Balcão',
              title: 'Estética e limpeza',
              desc: 'Ceras, sprays e acabamento.',
              tone: 'bg-[#FEF2F2] text-[#991B1B]',
            },
          ].map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onSelectCategory(tile.id)}
              className={`group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-transform hover:-translate-y-0.5 ${tile.tone}`}
            >
              <span className="min-w-0">
                <span className="block text-[9px] font-extrabold uppercase tracking-[0.14em] opacity-60">
                  {tile.kicker}
                </span>
                <span className="mt-0.5 block truncate text-sm font-extrabold">{tile.title}</span>
                <span className="mt-0.5 block truncate text-[11px] opacity-70">{tile.desc}</span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c.id)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[11px] font-bold text-[#17191D] transition-colors hover:border-[#202C70]/40 hover:text-[#202C70]"
            >
              <CategoryIcon iconName={c.iconName} className="h-3.5 w-3.5 text-[#202C70]" />
              {c.shortName}
              <span className="font-mono text-[9px] text-[#9BA0AA]">{counts.get(c.id) || 0}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
