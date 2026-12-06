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

const PAGE_SIZE = 20;
type ArrayField = 'brands' | 'viscosities' | 'applications' | 'specifications';

export const Catalog: React.FC<CatalogProps> = ({ filters, setFilters, onResetFilters }) => {
  const { products } = useShop();
  const [drawer, setDrawer] = useState(false);
  const [page, setPage] = useState(1);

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

  const panel = (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
        <h3 className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#17191D]">
          Filtrar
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

      <Group title={`Departamento · ${CATEGORIES.length}`}>
        <button
          type="button"
          onClick={() => setCategory(null)}
          className={`w-full rounded px-2 py-1.5 text-left text-[11px] font-bold ${
            filters.categoryId === null ? 'bg-[#202C70] text-white' : 'hover:bg-[#F4F5F7]'
          }`}
        >
          Todos
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`flex w-full items-center justify-between gap-1.5 rounded px-2 py-1.5 text-left text-[11px] ${
              filters.categoryId === c.id
                ? 'bg-[#202C70] font-bold text-white'
                : 'text-[#17191D] hover:bg-[#F4F5F7]'
            }`}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <CategoryIcon
                iconName={c.iconName}
                className={`h-3 w-3 shrink-0 ${
                  filters.categoryId === c.id ? 'text-sky-300' : 'text-[#202C70]'
                }`}
              />
              <span className="truncate">{c.shortName}</span>
            </span>
            <span className="shrink-0 font-mono text-[9px] opacity-60">
              {products.filter((p) => p.categoryId === c.id).length}
            </span>
          </button>
        ))}
      </Group>

      {facets.brands.length > 0 && (
        <Group title={`Marca · ${facets.brands.length}`} defaultOpen={false}>
          <div className="max-h-52 space-y-0.5 overflow-y-auto pr-1">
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
        </Group>
      )}

      {facets.viscosities.length > 0 && (
        <Group title={`Viscosidade · ${facets.viscosities.length}`}>
          <div className="flex flex-wrap gap-1">
            {facets.viscosities.map(({ value, count }) => (
              <button
                key={value}
                type="button"
                onClick={() => toggle('viscosities', value)}
                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                  filters.viscosities.includes(value)
                    ? 'border-[#D9252A] bg-[#D9252A] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#17191D] hover:border-[#202C70]/50'
                }`}
              >
                {value} <span className="opacity-60">{count}</span>
              </button>
            ))}
          </div>
        </Group>
      )}

      {facets.applications.length > 1 && (
        <Group title={`Aplicação · ${facets.applications.length}`} defaultOpen={false}>
          <div className="max-h-48 space-y-0.5 overflow-y-auto pr-1">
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
        </Group>
      )}

      {facets.specifications.length > 0 && (
        <Group title={`Norma · ${facets.specifications.length}`} defaultOpen={false}>
          <div className="max-h-48 space-y-0.5 overflow-y-auto pr-1">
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
        </Group>
      )}
    </div>
  );

  return (
    <section id="catalogo" className="border-t border-[#E5E7EB] bg-[#F4F5F7] py-7 sm:py-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-2xl">
              {activeCategory ? activeCategory.name : 'Catálogo'}
            </h2>
            <p className="mt-0.5 text-xs text-[#737780]">
              <strong className="text-[#17191D]">{results.length}</strong> produtos · página {page} de{' '}
              {pages}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#202C70] px-3 text-[11px] font-bold text-white lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filtros
              {activeCount > 0 && (
                <span className="rounded-full bg-[#D9252A] px-1.5 text-[10px]">{activeCount}</span>
              )}
            </button>

            <div className="relative min-w-[170px] flex-1 sm:max-w-[240px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737780]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Buscar produto ou SAE"
                aria-label="Buscar no catálogo"
                className="h-9 w-full rounded-lg border border-[#E5E7EB] bg-white pl-8 pr-7 text-[11px] focus:border-[#202C70] focus:outline-none"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#737780]"
                  aria-label="Limpar busca"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))
              }
              aria-label="Ordenar"
              className="h-9 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-2 text-[11px] font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
            >
              <option value="relevance">Relevância</option>
              <option value="alpha-asc">A–Z</option>
              <option value="alpha-desc">Z–A</option>
            </select>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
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
            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto text-[10px] font-extrabold uppercase tracking-wider text-[#D9252A] hover:underline"
            >
              Limpar tudo
            </button>
          </div>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-12">
          <aside className="sticky top-24 hidden rounded-lg border border-[#E5E7EB] bg-white p-4 lg:col-span-3 lg:block">
            {panel}
          </aside>

          <div className="min-w-0 lg:col-span-9">
            {results.length === 0 ? (
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-8 text-center">
                <PackageSearch className="mx-auto mb-3 h-7 w-7 text-[#202C70]" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-[#17191D]">Nada com esses filtros</h3>
                <p className="mt-1 text-xs text-[#737780]">
                  Remova um filtro ou fale com a equipe para a indicação certa.
                </p>
                <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="h-9 rounded-lg bg-[#202C70] px-4 text-[11px] font-extrabold uppercase text-white"
                  >
                    Limpar
                  </button>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl('indicação de produto')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 text-[11px] font-extrabold uppercase text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-4">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}

            {pages > 1 && (
              <nav aria-label="Paginação" className="mt-6 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setPage((n) => Math.max(1, n - 1))}
                  disabled={page === 1}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-[11px] font-bold text-[#17191D] disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-1">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      aria-current={n === page ? 'page' : undefined}
                      className={`h-8 min-w-[32px] rounded-md px-1 font-mono text-[11px] font-bold ${
                        n === page
                          ? 'bg-[#202C70] text-white'
                          : 'border border-[#E5E7EB] bg-white text-[#17191D] hover:bg-[#EEF1FA]'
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
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-[11px] font-bold text-[#17191D] disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Próxima</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 lg:hidden" onClick={() => setDrawer(false)}>
          <div
            className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Filtros"
          >
            <div className="flex items-center justify-between bg-[#202C70] p-4 text-white">
              <span className="text-[11px] font-extrabold uppercase tracking-wider">
                Filtros · {results.length}
              </span>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="rounded-lg bg-white/10 p-1.5"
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
                className="h-11 flex-1 rounded-lg border border-[#E5E7EB] text-xs font-bold text-[#17191D]"
              >
                Limpar
              </button>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="h-11 flex-1 rounded-lg bg-[#D9252A] text-xs font-extrabold uppercase text-white"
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

const Group: React.FC<{ title: string; defaultOpen?: boolean; children: React.ReactNode }> = ({
  title,
  defaultOpen = true,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB] pb-3.5 last:border-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mb-1.5 flex w-full items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#17191D]"
      >
        {title}
        <ChevronDown
          className={`h-3 w-3 text-[#737780] transition-transform ${open ? 'rotate-180' : ''}`}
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
    className="flex w-full items-center justify-between gap-2 rounded px-1 py-1 text-left text-[11px] hover:bg-[#F4F5F7]"
  >
    <span className="flex min-w-0 items-center gap-1.5">
      <span
        className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-sm border ${
          checked ? 'border-[#202C70] bg-[#202C70] text-white' : 'border-[#C3C7CF] bg-white'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 10 10" className="h-2 w-2" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1.5 5.5 4 8l4.5-5.5" />
          </svg>
        )}
      </span>
      <span className="truncate text-[#17191D]">{label}</span>
    </span>
    <span className="shrink-0 font-mono text-[9px] text-[#9BA0AA]">{count}</span>
  </button>
);

const Chip: React.FC<{ label: string; onRemove: () => void; mono?: boolean }> = ({
  label,
  onRemove,
  mono,
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70] ${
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
