import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PackageSearch,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { FilterState } from '../types/product';
import { extractAvailableFacets, filterAndSortProducts } from '../utils/catalogSearch';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onResetFilters: () => void;
}

const PAGE_SIZE = 12;
type ArrayField = 'brands' | 'productTypes' | 'viscosities' | 'specifications' | 'applications' | 'variations';

export const Catalog: React.FC<CatalogProps> = ({ filters, setFilters, onResetFilters }) => {
  const { products } = useShop();
  const [mobileFilters, setMobileFilters] = useState(false);
  const [page, setPage] = useState(1);

  const results = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);
  const facets = useMemo(() => extractAvailableFacets(products, filters.categoryId), [products, filters.categoryId]);
  const activeCategory = filters.categoryId ? CATEGORY_MAP[filters.categoryId] : null;

  useEffect(() => setPage(1), [filters]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const activeCount =
    (filters.categoryId ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0) +
    filters.brands.length +
    filters.viscosities.length +
    filters.specifications.length +
    filters.applications.length;

  const toggle = (field: ArrayField, value: string) => {
    setFilters((prev) => {
      const exists = prev[field].includes(value);
      return { ...prev, [field]: exists ? prev[field].filter((v) => v !== value) : [...prev[field], value] };
    });
  };

  const setCategory = (id: string | null) =>
    setFilters((prev) => ({
      ...prev,
      categoryId: id,
      productTypes: [],
      viscosities: [],
      specifications: [],
      applications: [],
      variations: [],
    }));

  const panel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#17191D]">Filtros</h3>
        {activeCount > 0 && (
          <button type="button" onClick={onResetFilters} className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D9252A] hover:underline">
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Limpar ({activeCount})
          </button>
        )}
      </div>

      <FilterGroup title={`Categoria (${CATEGORIES.length})`}>
        <button
          type="button"
          onClick={() => setCategory(null)}
          className={`w-full rounded-md px-2.5 py-1.5 text-left text-xs font-bold transition-colors ${
            filters.categoryId === null ? 'bg-[#202C70] text-white' : 'text-[#17191D] hover:bg-[#F4F5F7]'
          }`}
        >
          Todas as categorias
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
              filters.categoryId === c.id ? 'bg-[#202C70] font-bold text-white' : 'text-[#17191D] hover:bg-[#F4F5F7]'
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <CategoryIcon iconName={c.iconName} className={`h-3.5 w-3.5 shrink-0 ${filters.categoryId === c.id ? 'text-sky-300' : 'text-[#202C70]'}`} />
              <span className="truncate">{c.name}</span>
            </span>
            <span className="shrink-0 font-mono text-[10px] opacity-70">
              {products.filter((p) => p.categoryId === c.id).length}
            </span>
          </button>
        ))}
      </FilterGroup>

      {facets.viscosities.length > 0 && (
        <FilterGroup title={`Viscosidade (${facets.viscosities.length})`}>
          <div className="flex flex-wrap gap-1.5">
            {facets.viscosities.map(({ value, count }) => (
              <button
                key={value}
                type="button"
                onClick={() => toggle('viscosities', value)}
                className={`rounded border px-2 py-1 font-mono text-[11px] font-bold transition-colors ${
                  filters.viscosities.includes(value)
                    ? 'border-[#D9252A] bg-[#D9252A] text-white'
                    : 'border-[#E5E7EB] bg-[#F4F5F7] text-[#17191D] hover:bg-[#EEF1FA]'
                }`}
              >
                {value} <span className="opacity-70">({count})</span>
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.brands.length > 0 && (
        <FilterGroup title={`Marca (${facets.brands.length})`}>
          {facets.brands.map(({ value, count }) => (
            <CheckRow key={value} label={value} count={count} checked={filters.brands.includes(value)} onChange={() => toggle('brands', value)} />
          ))}
        </FilterGroup>
      )}

      {facets.applications.length > 1 && (
        <FilterGroup title={`Aplicação (${facets.applications.length})`}>
          {facets.applications.map(({ value, count }) => (
            <CheckRow key={value} label={value} count={count} checked={filters.applications.includes(value)} onChange={() => toggle('applications', value)} />
          ))}
        </FilterGroup>
      )}

      {facets.specifications.length > 0 && (
        <FilterGroup title={`Especificação (${facets.specifications.length})`} defaultOpen={false}>
          {facets.specifications.map(({ value, count }) => (
            <CheckRow key={value} label={value} count={count} checked={filters.specifications.includes(value)} onChange={() => toggle('specifications', value)} />
          ))}
        </FilterGroup>
      )}
    </div>
  );

  return (
    <section id="catalogo" className="border-t border-[#E5E7EB] bg-[#F4F5F7] py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-card sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-3xl">
                {activeCategory ? activeCategory.name : 'Catálogo completo'}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#737780]">
                {activeCategory
                  ? activeCategory.description
                  : 'Escolha a variação técnica e monte sua lista de orçamento. A equipe confirma disponibilidade e valores.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFilters(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#202C70] px-3.5 text-xs font-bold text-white lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filtros
                {activeCount > 0 && <span className="rounded-full bg-[#D9252A] px-1.5 py-0.5 text-[10px]">{activeCount}</span>}
              </button>

              <div className="relative min-w-[200px] flex-1 sm:flex-none sm:min-w-[260px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]" aria-hidden="true" />
                <input
                  type="search"
                  value={filters.searchQuery}
                  onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                  placeholder="Filtrar por nome, marca, SAE..."
                  aria-label="Filtrar catálogo"
                  className="h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] pl-9 pr-8 text-xs text-[#17191D] focus:border-[#202C70] focus:bg-white focus:outline-none"
                />
                {filters.searchQuery && (
                  <button type="button" onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#737780]" aria-label="Limpar busca">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <select
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))}
                aria-label="Ordenar catálogo"
                className="h-10 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
              >
                <option value="relevance">Relevância</option>
                <option value="alpha-asc">A–Z</option>
                <option value="alpha-desc">Z–A</option>
              </select>
            </div>
          </div>

          {activeCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#737780]">Ativos</span>
              {activeCategory && <Chip label={activeCategory.name} onRemove={() => setCategory(null)} />}
              {filters.searchQuery.trim() && <Chip label={`“${filters.searchQuery}”`} onRemove={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))} />}
              {filters.viscosities.map((v) => <Chip key={v} label={v} mono onRemove={() => toggle('viscosities', v)} />)}
              {filters.brands.map((b) => <Chip key={b} label={b} onRemove={() => toggle('brands', b)} />)}
              {filters.applications.map((a) => <Chip key={a} label={a} onRemove={() => toggle('applications', a)} />)}
              {filters.specifications.map((s) => <Chip key={s} label={s} onRemove={() => toggle('specifications', s)} />)}
              <button type="button" onClick={onResetFilters} className="ml-auto text-[11px] font-extrabold text-[#D9252A] hover:underline">
                Limpar tudo
              </button>
            </div>
          )}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <aside className="sticky top-28 hidden rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-card lg:col-span-3 lg:block">
            {panel}
          </aside>

          <div className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between px-1">
              <p className="text-xs text-[#737780] sm:text-sm">
                <strong className="font-extrabold text-[#17191D]">{results.length}</strong>{' '}
                {results.length === 1 ? 'produto' : 'produtos'} encontrados
              </p>
              <span className="hidden text-xs text-[#737780] sm:inline">Página {page} de {pages}</span>
            </div>

            {results.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>

                {pages > 1 && (
                  <nav aria-label="Paginação do catálogo" className="mt-8 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6">
                    <button
                      type="button"
                      onClick={() => setPage((n) => Math.max(1, n - 1))}
                      disabled={page === 1}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-bold text-[#17191D] transition-colors hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Anterior
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setPage(n)}
                          aria-current={n === page ? 'page' : undefined}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                            n === page ? 'bg-[#202C70] text-white' : 'border border-[#E5E7EB] bg-white text-[#17191D] hover:bg-[#F4F5F7]'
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
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-bold text-[#17191D] transition-colors hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Próxima
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 text-center shadow-card sm:p-12">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF1FA] text-[#202C70]">
                  <PackageSearch className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#17191D]">Nenhum produto com esses filtros</h3>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-[#737780]">
                  Tente remover um filtro ou peça a indicação direto para a equipe. A gente confirma
                  a disponibilidade e a especificação certa.
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button type="button" onClick={onResetFilters} className="h-11 rounded-lg bg-[#202C70] px-5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#182157]">
                    Limpar filtros
                  </button>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl(filters.searchQuery ? `disponibilidade de ${filters.searchQuery}` : 'indicação de produto')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#16A34A] px-5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 lg:hidden" onClick={() => setMobileFilters(false)}>
          <div className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between bg-[#202C70] p-4 text-white">
              <span className="text-sm font-extrabold uppercase tracking-wider">Filtrar ({results.length})</span>
              <button type="button" onClick={() => setMobileFilters(false)} className="rounded-lg bg-white/10 p-1.5" aria-label="Fechar filtros">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="flex gap-2.5 border-t border-[#E5E7EB] bg-[#F4F5F7] p-4">
              <button type="button" onClick={onResetFilters} className="h-11 flex-1 rounded-lg border border-[#E5E7EB] bg-white text-xs font-bold text-[#17191D]">
                Limpar
              </button>
              <button type="button" onClick={() => setMobileFilters(false)} className="h-11 flex-1 rounded-lg bg-[#D9252A] text-xs font-extrabold uppercase text-white">
                Ver {results.length}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const FilterGroup: React.FC<{ title: string; defaultOpen?: boolean; children: React.ReactNode }> = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB] pb-4 last:border-0 last:pb-0">
      <button type="button" onClick={() => setOpen((v) => !v)} className="mb-2 flex w-full items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#17191D]">
        {title}
        <ChevronDown className={`h-4 w-4 text-[#737780] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && <div className="space-y-1">{children}</div>}
    </div>
  );
};

const CheckRow: React.FC<{ label: string; count: number; checked: boolean; onChange: () => void }> = ({ label, count, checked, onChange }) => (
  <button type="button" onClick={onChange} className="flex w-full items-center justify-between gap-2 rounded-md px-1.5 py-1.5 text-left text-xs transition-colors hover:bg-[#F4F5F7]">
    <span className="flex min-w-0 items-center gap-2">
      <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${checked ? 'border-[#202C70] bg-[#202C70] text-white' : 'border-[#C3C7CF] bg-white'}`}>
        {checked && <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1.5 5.5 4 8l4.5-5.5" /></svg>}
      </span>
      <span className={`truncate ${checked ? 'font-bold text-[#17191D]' : 'text-[#17191D]'}`}>{label}</span>
    </span>
    <span className="shrink-0 font-mono text-[10px] text-[#737780]">{count}</span>
  </button>
);

const Chip: React.FC<{ label: string; onRemove: () => void; mono?: boolean }> = ({ label, onRemove, mono }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#EEF1FA] px-2.5 py-1 text-[11px] font-bold text-[#202C70] ${mono ? 'font-mono' : ''}`}>
    {label}
    <button type="button" onClick={onRemove} aria-label={`Remover ${label}`} className="text-[#202C70]/60 hover:text-[#D9252A]">
      <X className="h-3 w-3" aria-hidden="true" />
    </button>
  </span>
);
