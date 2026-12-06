import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MessageCircle,
  PackageSearch,
  Plus,
  RotateCcw,
  Rows3,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { FilterState, Product } from '../types/product';
import { extractAvailableFacets, filterAndSortProducts } from '../utils/catalogSearch';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onResetFilters: () => void;
}

const PAGE_SIZE = 20;
type ArrayField = 'brands' | 'viscosities' | 'applications' | 'specifications';

export const Catalog: React.FC<CatalogProps> = ({ filters, setFilters, onResetFilters }) => {
  const { products, setSelectedProduct, addToCart } = useShop();
  const [mobileFilters, setMobileFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<'table' | 'grid'>('table');
  const [addedId, setAddedId] = useState<string | null>(null);

  const results = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);
  const facets = useMemo(
    () => extractAvailableFacets(products, filters.categoryId),
    [products, filters.categoryId]
  );
  const activeCategory = filters.categoryId ? CATEGORY_MAP[filters.categoryId] : null;

  useEffect(() => setPage(1), [filters]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const activeCount =
    (filters.categoryId ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0) +
    filters.brands.length +
    filters.viscosities.length +
    filters.applications.length +
    filters.specifications.length;

  const toggle = (field: ArrayField, value: string) =>
    setFilters((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));

  const setCategory = (id: string | null) =>
    setFilters((prev) => ({
      ...prev,
      categoryId: id,
      viscosities: [],
      specifications: [],
      applications: [],
      variations: [],
    }));

  const quickAdd = (p: Product) => {
    const v = p.variations[0];
    if (!v) return;
    addToCart(p, v, 1);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const panel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#D7DAE0] pb-3">
        <h3 className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#17191D]">
          Filtros técnicos
        </h3>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-[10px] font-bold text-[#D9252A] hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Limpar
          </button>
        )}
      </div>

      <FilterGroup title={`Família · ${CATEGORIES.length}`}>
        <button
          type="button"
          onClick={() => setCategory(null)}
          className={`w-full rounded px-2 py-1.5 text-left text-xs font-bold transition-colors ${
            filters.categoryId === null
              ? 'bg-[#202C70] text-white'
              : 'text-[#17191D] hover:bg-[#F4F5F7]'
          }`}
        >
          Todas as famílias
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-xs transition-colors ${
              filters.categoryId === c.id
                ? 'bg-[#202C70] font-bold text-white'
                : 'text-[#17191D] hover:bg-[#F4F5F7]'
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <CategoryIcon
                iconName={c.iconName}
                className={`h-3.5 w-3.5 shrink-0 ${
                  filters.categoryId === c.id ? 'text-sky-300' : 'text-[#202C70]'
                }`}
              />
              <span className="truncate">{c.name}</span>
            </span>
            <span className="shrink-0 font-mono text-[10px] opacity-70">
              {products.filter((p) => p.categoryId === c.id).length}
            </span>
          </button>
        ))}
      </FilterGroup>

      {facets.viscosities.length > 0 && (
        <FilterGroup title={`Viscosidade · ${facets.viscosities.length}`}>
          <div className="flex flex-wrap gap-1">
            {facets.viscosities.map(({ value, count }) => (
              <button
                key={value}
                type="button"
                onClick={() => toggle('viscosities', value)}
                className={`rounded-sm border px-1.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                  filters.viscosities.includes(value)
                    ? 'border-[#D9252A] bg-[#D9252A] text-white'
                    : 'border-[#D7DAE0] bg-white text-[#17191D] hover:border-[#202C70]'
                }`}
              >
                {value}
                <span className="ml-1 opacity-60">{count}</span>
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.brands.length > 0 && (
        <FilterGroup title={`Marca · ${facets.brands.length}`}>
          <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
            {facets.brands.map(({ value, count }) => (
              <CheckRow
                key={value}
                label={value}
                count={count}
                checked={filters.brands.includes(value)}
                onChange={() => toggle('brands', value)}
              />
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.applications.length > 1 && (
        <FilterGroup title={`Aplicação · ${facets.applications.length}`} defaultOpen={false}>
          <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
            {facets.applications.map(({ value, count }) => (
              <CheckRow
                key={value}
                label={value}
                count={count}
                checked={filters.applications.includes(value)}
                onChange={() => toggle('applications', value)}
              />
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.specifications.length > 0 && (
        <FilterGroup title={`Norma · ${facets.specifications.length}`} defaultOpen={false}>
          <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
            {facets.specifications.map(({ value, count }) => (
              <CheckRow
                key={value}
                label={value}
                count={count}
                checked={filters.specifications.includes(value)}
                onChange={() => toggle('specifications', value)}
              />
            ))}
          </div>
        </FilterGroup>
      )}
    </div>
  );

  return (
    <section id="catalogo" className="border-t border-[#E5E7EB] bg-[#F4F5F7] py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 border-b-2 border-[#17191D] pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D9252A]">
              Índice 03 · catálogo
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-2xl">
              {activeCategory ? activeCategory.name : 'Tabela completa de produtos'}
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-[#737780]">
              {activeCategory
                ? activeCategory.description
                : 'Consulte código, SAE, embalagem e aplicação. Monte a lista e confirme com a equipe.'}
            </p>
          </div>
          <p className="font-mono text-[11px] tabular-nums text-[#5A5D66]">
            <strong className="text-[#17191D]">{results.length}</strong> itens · pág. {page}/{pages}
          </p>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFilters(true)}
            className="inline-flex h-10 items-center gap-2 rounded border border-[#202C70] bg-[#202C70] px-3 text-[11px] font-bold text-white lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filtros
            {activeCount > 0 && (
              <span className="rounded-sm bg-[#D9252A] px-1.5 py-0.5 text-[10px]">{activeCount}</span>
            )}
          </button>

          <div className="relative min-w-[190px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.searchQuery}
              onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Código, nome, marca ou SAE"
              aria-label="Filtrar catálogo"
              className="h-10 w-full rounded border border-[#D7DAE0] bg-white pl-9 pr-8 text-xs text-[#17191D] focus:border-[#202C70] focus:outline-none"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#737780]"
                aria-label="Limpar busca"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))
            }
            aria-label="Ordenar"
            className="h-10 cursor-pointer rounded border border-[#D7DAE0] bg-white px-2 text-[11px] font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
          >
            <option value="relevance">Relevância</option>
            <option value="alpha-asc">A–Z</option>
            <option value="alpha-desc">Z–A</option>
          </select>

          <div className="ml-auto inline-flex overflow-hidden rounded border border-[#D7DAE0] bg-white">
            <button
              type="button"
              onClick={() => setView('table')}
              aria-pressed={view === 'table'}
              className={`inline-flex h-10 items-center gap-1.5 px-3 text-[11px] font-bold ${
                view === 'table' ? 'bg-[#17191D] text-white' : 'text-[#17191D] hover:bg-[#F4F5F7]'
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
              Tabela
            </button>
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              className={`inline-flex h-10 items-center gap-1.5 px-3 text-[11px] font-bold ${
                view === 'grid' ? 'bg-[#17191D] text-white' : 'text-[#17191D] hover:bg-[#F4F5F7]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Grade
            </button>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737780]">
              Ativos
            </span>
            {activeCategory && (
              <Chip label={activeCategory.name} onRemove={() => setCategory(null)} />
            )}
            {filters.searchQuery.trim() && (
              <Chip
                label={`“${filters.searchQuery}”`}
                onRemove={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
              />
            )}
            {filters.viscosities.map((v) => (
              <Chip key={v} label={v} mono onRemove={() => toggle('viscosities', v)} />
            ))}
            {filters.brands.map((b) => (
              <Chip key={b} label={b} onRemove={() => toggle('brands', b)} />
            ))}
            {filters.applications.map((a) => (
              <Chip key={a} label={a} onRemove={() => toggle('applications', a)} />
            ))}
            {filters.specifications.map((s) => (
              <Chip key={s} label={s} onRemove={() => toggle('specifications', s)} />
            ))}
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <aside className="sticky top-24 hidden rounded-md border border-[#D7DAE0] bg-white p-4 lg:col-span-3 lg:block">
            {panel}
          </aside>

          <div className="min-w-0 lg:col-span-9">
            {results.length === 0 ? (
              <div className="rounded-md border border-[#D7DAE0] bg-white p-8 text-center sm:p-12">
                <PackageSearch className="mx-auto mb-3 h-8 w-8 text-[#202C70]" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-[#17191D]">
                  Nenhum item com esses filtros
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-[#737780]">
                  Ajuste a combinação ou peça a indicação técnica pelo WhatsApp.
                </p>
                <div className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="h-10 rounded bg-[#202C70] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white"
                  >
                    Limpar filtros
                  </button>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl('indicação técnica de produto')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded bg-[#16A34A] px-4 text-[11px] font-extrabold uppercase tracking-wider text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:block">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[860px] border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#D7DAE0] bg-[#F8F9FB] font-mono text-[10px] uppercase tracking-[0.08em] text-[#737780]">
                          <th className="px-3 py-2.5 font-bold">Código</th>
                          <th className="px-3 py-2.5 font-bold">Produto</th>
                          <th className="px-3 py-2.5 font-bold">Família</th>
                          <th className="px-3 py-2.5 font-bold">SAE</th>
                          <th className="px-3 py-2.5 font-bold">Embalagem</th>
                          <th className="px-3 py-2.5 font-bold">Aplicação</th>
                          <th className="px-3 py-2.5 text-right font-bold">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EDEEF1]">
                        {visible.map((p) => (
                          <tr key={p.id} className="group transition-colors hover:bg-[#F8F9FB]">
                            <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[#737780]">
                              {p.code}
                            </td>
                            <td className="px-3 py-2.5">
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(p)}
                                className="text-left text-[13px] font-bold leading-snug text-[#17191D] group-hover:text-[#202C70]"
                              >
                                {p.name}
                              </button>
                              <span className="block text-[11px] text-[#737780]">{p.brand}</span>
                            </td>
                            <td className="max-w-[180px] truncate px-3 py-2.5 text-xs text-[#5A5D66]">
                              {p.categoryName}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5">
                              {p.viscosities.slice(0, 2).map((v) => (
                                <span
                                  key={v}
                                  className="mr-1 inline-block rounded-sm border border-[#D7DAE0] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#202C70]"
                                >
                                  {v}
                                </span>
                              ))}
                              {!p.viscosities.length && (
                                <span className="font-mono text-[11px] text-[#9BA0AA]">—</span>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[#5A5D66]">
                              {p.packaging}
                            </td>
                            <td className="max-w-[200px] truncate px-3 py-2.5 text-[11px] text-[#5A5D66]">
                              {p.application}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  type="button"
                                  onClick={() => setSelectedProduct(p)}
                                  aria-label={`Abrir ficha de ${p.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D7DAE0] text-[#202C70] transition-colors hover:border-[#202C70]"
                                >
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => quickAdd(p)}
                                  aria-label={`Adicionar ${p.name} ao orçamento`}
                                  className={`inline-flex h-8 items-center gap-1 rounded px-2 text-[10px] font-extrabold uppercase tracking-wider text-white transition-colors ${
                                    addedId === p.id
                                      ? 'bg-emerald-600'
                                      : 'bg-[#D9252A] hover:bg-[#B81D22]'
                                  }`}
                                >
                                  {addedId === p.id ? (
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                  ) : (
                                    <Plus className="h-3 w-3" aria-hidden="true" />
                                  )}
                                  Orçar
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile list */}
                <ul className="divide-y divide-[#E5E7EB] overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:hidden">
                  {visible.map((p) => (
                    <li key={p.id} className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(p)}
                          className="min-w-0 text-left"
                        >
                          <span className="block font-mono text-[10px] text-[#737780]">
                            {p.code} · {p.brand}
                          </span>
                          <span className="mt-0.5 block text-[13px] font-bold leading-snug text-[#17191D]">
                            {p.name}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => quickAdd(p)}
                          aria-label={`Adicionar ${p.name}`}
                          className={`inline-flex h-8 shrink-0 items-center gap-1 rounded px-2 text-[10px] font-extrabold uppercase text-white ${
                            addedId === p.id ? 'bg-emerald-600' : 'bg-[#D9252A]'
                          }`}
                        >
                          {addedId === p.id ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        </button>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {p.viscosities.slice(0, 2).map((v) => (
                          <span
                            key={v}
                            className="rounded-sm border border-[#D7DAE0] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#202C70]"
                          >
                            {v}
                          </span>
                        ))}
                        <span className="rounded-sm bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-[10px] text-[#5A5D66]">
                          {p.packaging}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {pages > 1 && (
              <nav
                aria-label="Paginação"
                className="mt-6 flex items-center justify-between gap-2 border-t border-[#D7DAE0] pt-4"
              >
                <button
                  type="button"
                  onClick={() => setPage((n) => Math.max(1, n - 1))}
                  disabled={page === 1}
                  className="inline-flex h-9 items-center gap-1 rounded border border-[#D7DAE0] bg-white px-3 text-[11px] font-bold text-[#17191D] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Anterior
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      aria-current={n === page ? 'page' : undefined}
                      className={`h-8 w-8 rounded-sm font-mono text-[11px] font-bold ${
                        n === page
                          ? 'bg-[#202C70] text-white'
                          : 'border border-[#D7DAE0] bg-white text-[#17191D] hover:bg-[#F4F5F7]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPage((n) => Math.min(pages, n + 1))}
                  disabled={page === pages}
                  className="inline-flex h-9 items-center gap-1 rounded border border-[#D7DAE0] bg-white px-3 text-[11px] font-bold text-[#17191D] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Próxima
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {mobileFilters && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 lg:hidden"
          onClick={() => setMobileFilters(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#202C70] p-4 text-white">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider">
                Filtros · {results.length}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="rounded bg-white/10 p-1.5"
                aria-label="Fechar filtros"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="flex gap-2 border-t border-[#E5E7EB] p-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="h-11 flex-1 rounded border border-[#D7DAE0] bg-white text-xs font-bold text-[#17191D]"
              >
                Limpar
              </button>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="h-11 flex-1 rounded bg-[#D9252A] text-xs font-extrabold uppercase text-white"
              >
                Ver {results.length}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const FilterGroup: React.FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#EDEEF1] pb-4 last:border-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mb-2 flex w-full items-center justify-between font-mono text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#17191D]"
      >
        {title}
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#737780] transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <div className="space-y-0.5">{children}</div>}
    </div>
  );
};

const CheckRow: React.FC<{
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}> = ({ label, count, checked, onChange }) => (
  <button
    type="button"
    onClick={onChange}
    className="flex w-full items-center justify-between gap-2 rounded px-1.5 py-1.5 text-left text-xs transition-colors hover:bg-[#F4F5F7]"
  >
    <span className="flex min-w-0 items-center gap-2">
      <span
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border ${
          checked ? 'border-[#202C70] bg-[#202C70] text-white' : 'border-[#C3C7CF] bg-white'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1.5 5.5 4 8l4.5-5.5" />
          </svg>
        )}
      </span>
      <span className={`truncate ${checked ? 'font-bold text-[#17191D]' : 'text-[#17191D]'}`}>
        {label}
      </span>
    </span>
    <span className="shrink-0 font-mono text-[10px] text-[#9BA0AA]">{count}</span>
  </button>
);

const Chip: React.FC<{ label: string; onRemove: () => void; mono?: boolean }> = ({
  label,
  onRemove,
  mono,
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70] ${
      mono ? 'font-mono' : ''
    }`}
  >
    {label}
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remover ${label}`}
      className="text-[#202C70]/60 hover:text-[#D9252A]"
    >
      <X className="h-2.5 w-2.5" aria-hidden="true" />
    </button>
  </span>
);
