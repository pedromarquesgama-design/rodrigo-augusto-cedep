import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  MessageCircle,
  PackageSearch,
  Plus,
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

const PAGE_STEP = 12;
type ArrayField = 'brands' | 'viscosities' | 'applications' | 'specifications';

export const Catalog: React.FC<CatalogProps> = ({ filters, setFilters, onResetFilters }) => {
  const { products } = useShop();
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);
  const [drawer, setDrawer] = useState(false);

  const results = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);
  const facets = useMemo(
    () => extractAvailableFacets(products, filters.categoryId),
    [products, filters.categoryId]
  );
  const activeCategory = filters.categoryId ? CATEGORY_MAP[filters.categoryId] : null;

  useEffect(() => setVisibleCount(PAGE_STEP), [filters]);

  const visible = results.slice(0, visibleCount);
  const remaining = results.length - visible.length;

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
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#17191D]">
          Refinar
        </h3>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D9252A] hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Limpar
          </button>
        )}
      </div>

      {facets.viscosities.length > 0 && (
        <Group title={`Viscosidade · ${facets.viscosities.length}`}>
          <div className="flex flex-wrap gap-1.5">
            {facets.viscosities.map(({ value, count }) => (
              <button
                key={value}
                type="button"
                onClick={() => toggle('viscosities', value)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                  filters.viscosities.includes(value)
                    ? 'border-[#202C70] bg-[#202C70] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#17191D] hover:border-[#202C70]/50'
                }`}
              >
                {value} <span className="opacity-60">{count}</span>
              </button>
            ))}
          </div>
        </Group>
      )}

      {facets.brands.length > 0 && (
        <Group title={`Marca · ${facets.brands.length}`}>
          <div className="max-h-60 space-y-0.5 overflow-y-auto pr-1">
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

      {facets.applications.length > 1 && (
        <Group title={`Aplicação · ${facets.applications.length}`} defaultOpen={false}>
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
        </Group>
      )}

      {facets.specifications.length > 0 && (
        <Group title={`Norma · ${facets.specifications.length}`} defaultOpen={false}>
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
        </Group>
      )}
    </div>
  );

  return (
    <section id="catalogo" className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D9252A]">
              Galeria completa
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-[#17191D] sm:text-3xl">
              {activeCategory ? activeCategory.name : 'Todos os produtos'}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#737780]">
              {activeCategory
                ? activeCategory.description
                : 'Imagem, aplicação e especificação lado a lado. Adicione ao orçamento e confirme com a equipe.'}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[11px] text-[#5A5D66]">
            <strong className="text-[#17191D]">{results.length}</strong> itens ·{' '}
            {visible.length} exibidos
          </p>
        </div>

        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
              filters.categoryId === null
                ? 'border-[#17191D] bg-[#17191D] text-white'
                : 'border-[#E5E7EB] bg-white text-[#17191D] hover:border-[#17191D]/40'
            }`}
          >
            Tudo
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                filters.categoryId === c.id
                  ? 'border-[#202C70] bg-[#202C70] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#17191D] hover:border-[#202C70]/40'
              }`}
            >
              <CategoryIcon iconName={c.iconName} className="h-3.5 w-3.5" />
              {c.shortName}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-y border-[#E5E7EB] py-3">
          <div className="relative min-w-[190px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.searchQuery}
              onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Buscar produto, marca ou SAE"
              aria-label="Buscar no catálogo"
              className="h-10 w-full rounded-full border border-[#E5E7EB] bg-[#F4F5F7] pl-9 pr-8 text-xs text-[#17191D] focus:border-[#202C70] focus:bg-white focus:outline-none"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#737780]"
                aria-label="Limpar busca"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#202C70] px-4 text-[11px] font-bold text-white hover:bg-[#182157]"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filtros
            {activeCount > 0 && (
              <span className="rounded-full bg-[#D9252A] px-1.5 py-0.5 text-[10px]">{activeCount}</span>
            )}
          </button>

          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))
            }
            aria-label="Ordenar"
            className="h-10 cursor-pointer rounded-full border border-[#E5E7EB] bg-white px-3 text-[11px] font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
          >
            <option value="relevance">Relevância</option>
            <option value="alpha-asc">A–Z</option>
            <option value="alpha-desc">Z–A</option>
          </select>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto text-[11px] font-bold text-[#D9252A] hover:underline"
            >
              Limpar tudo ({activeCount})
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-10 text-center">
            <PackageSearch className="mx-auto mb-3 h-8 w-8 text-[#202C70]" aria-hidden="true" />
            <h3 className="text-lg font-extrabold text-[#17191D]">Nenhum produto encontrado</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#737780]">
              Tente outra combinação ou peça a indicação da equipe no WhatsApp.
            </p>
            <div className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onResetFilters}
                className="h-11 rounded-full bg-[#202C70] px-5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                Limpar filtros
              </button>
              <a
                href={buildGeneralInquiryWhatsAppUrl('indicação de produto')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {remaining > 0 && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_STEP)}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#17191D] px-8 text-xs font-extrabold uppercase tracking-[0.14em] text-[#17191D] transition-colors hover:bg-[#17191D] hover:text-white"
                >
                  Carregar mais {Math.min(PAGE_STEP, remaining)} produtos
                </button>
                <p className="mt-2 font-mono text-[10px] text-[#9BA0AA]">
                  {visible.length} de {results.length}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {drawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60"
          onClick={() => setDrawer(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Filtros do catálogo"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] p-4">
              <span className="text-sm font-extrabold text-[#17191D]">
                Filtros <span className="font-mono text-xs text-[#737780]">({results.length})</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="rounded-full p-1.5 text-[#737780] hover:bg-[#F4F5F7]"
                aria-label="Fechar filtros"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="border-t border-[#E5E7EB] p-3">
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="h-12 w-full rounded-full bg-[#D9252A] text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#B81D22]"
              >
                Ver {results.length} produtos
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
    <div className="border-b border-[#E5E7EB] pb-4 last:border-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mb-2 flex w-full items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#17191D]"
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
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
          checked ? 'border-[#D9252A] bg-[#D9252A] text-white' : 'border-[#C3C7CF] bg-white'
        }`}
      >
        {checked && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
      </span>
      <span className="truncate text-[#17191D]">{label}</span>
    </span>
    <span className="shrink-0 font-mono text-[10px] text-[#9BA0AA]">{count}</span>
  </button>
);
