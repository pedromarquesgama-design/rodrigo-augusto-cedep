import React, { useMemo, useState } from 'react';
import { ArrowRight, ClipboardList, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { MAIN_BRANDS } from '../data/products';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';

interface HeroProps {
  onOpenCatalog: () => void;
  onApply: (preset: { searchQuery?: string; brand?: string; sae?: string; categoryId?: string | null }) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCatalog, onApply }) => {
  const { products } = useShop();
  const [code, setCode] = useState('');
  const [sae, setSae] = useState('');
  const [brand, setBrand] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const saeOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.viscosities.forEach((v) => set.add(v)));
    return Array.from(set).sort();
  }, [products]);

  const brands = useMemo(() => {
    const set = new Set<string>(MAIN_BRANDS.map((b) => b.name));
    products.forEach((p) => set.add(p.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [products]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply({
      searchQuery: code.trim(),
      brand: brand || undefined,
      sae: sae || undefined,
      categoryId: categoryId || null,
    });
  };

  return (
    <section id="inicio" className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#D9252A]">
              CEDEP · Catálogo técnico · desde 1982
            </p>
            <h1 className="mt-3 text-[2.3rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#17191D] sm:text-5xl">
              A especificação certa em segundos.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5A5D66]">
              Consulte por código, marca, viscosidade ou aplicação. Monte a lista e receba a
              confirmação de disponibilidade e valores pelo WhatsApp.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#E5E7EB]">
              {[
                { n: products.length, l: 'Itens catalogados' },
                { n: brands.length, l: 'Marcas' },
                { n: CATEGORIES.length, l: 'Famílias técnicas' },
              ].map((s) => (
                <div key={s.l} className="bg-white px-3 py-3">
                  <dt className="order-2 text-[10px] font-semibold uppercase tracking-wider text-[#737780]">
                    {s.l}
                  </dt>
                  <dd className="font-mono text-xl font-extrabold tabular-nums text-[#202C70]">
                    {s.n}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#16A34A] hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Não achou? Fale com um consultor
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={submit}
              className="overflow-hidden rounded-[10px] border border-[#D7DAE0] bg-[#F8F9FB] shadow-card"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#D7DAE0] bg-[#202C70] px-4 py-3 text-white">
                <span className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em]">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Consulta técnica
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                  filtros combináveis
                </span>
              </div>

              <div className="grid gap-4 p-4 sm:p-5">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737780]">
                    Código, produto ou palavra-chave
                  </span>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Ex.: 4100, Mobil, 20W-50, filtro"
                      className="h-11 w-full rounded-md border border-[#D7DAE0] bg-white pl-9 pr-3 text-sm text-[#17191D] placeholder:text-[#9BA0AA] focus:border-[#202C70] focus:outline-none focus:ring-2 focus:ring-[#202C70]/15"
                    />
                  </div>
                </label>

                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737780]">
                      Viscosidade
                    </span>
                    <select
                      value={sae}
                      onChange={(e) => setSae(e.target.value)}
                      className="h-11 w-full cursor-pointer rounded-md border border-[#D7DAE0] bg-white px-2.5 font-mono text-xs font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
                    >
                      <option value="">Todas</option>
                      {saeOptions.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737780]">
                      Marca
                    </span>
                    <select
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="h-11 w-full cursor-pointer rounded-md border border-[#D7DAE0] bg-white px-2.5 text-xs font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
                    >
                      <option value="">Todas</option>
                      {brands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737780]">
                      Família
                    </span>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="h-11 w-full cursor-pointer rounded-md border border-[#D7DAE0] bg-white px-2.5 text-xs font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
                    >
                      <option value="">Todas</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#D9252A] px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#B81D22]"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    Consultar catálogo
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCatalog}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#D7DAE0] bg-white px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#202C70] transition-colors hover:border-[#202C70]"
                  >
                    <ClipboardList className="h-4 w-4" aria-hidden="true" />
                    Ver tudo
                  </button>
                </div>
              </div>

              <p className="border-t border-[#E5E7EB] bg-white px-4 py-2.5 text-[11px] text-[#737780] sm:px-5">
                Disponibilidade e valores são confirmados pela equipe no WhatsApp. Sem preço
                automático e sem estoque fictício.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
