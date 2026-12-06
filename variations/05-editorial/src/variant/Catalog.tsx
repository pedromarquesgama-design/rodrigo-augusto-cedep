import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { FilterState } from '../types/product';
import { extractAvailableFacets, filterAndSortProducts } from '../utils/catalogSearch';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onResetFilters: () => void;
}

const STEP = 12;

export const Catalog: React.FC<CatalogProps> = ({ filters, setFilters, onResetFilters }) => {
  const { products } = useShop();
  const [visibleCount, setVisibleCount] = useState(STEP);

  const results = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);
  const facets = useMemo(
    () => extractAvailableFacets(products, filters.categoryId),
    [products, filters.categoryId]
  );
  const activeCategory = filters.categoryId ? CATEGORY_MAP[filters.categoryId] : null;

  useEffect(() => setVisibleCount(STEP), [filters]);

  const visible = results.slice(0, visibleCount);
  const remaining = results.length - visible.length;

  const activeCount =
    (filters.categoryId ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0) +
    filters.brands.length +
    filters.viscosities.length +
    filters.applications.length +
    filters.specifications.length;

  const selectOne = (field: 'brands' | 'viscosities' | 'applications' | 'specifications', value: string) =>
    setFilters((prev) => ({ ...prev, [field]: value ? [value] : [] }));

  const setCategory = (id: string | null) =>
    setFilters((prev) => ({
      ...prev,
      categoryId: id,
      brands: [],
      viscosities: [],
      specifications: [],
      applications: [],
      variations: [],
    }));

  return (
    <section id="catalogo" className="border-t border-[#17191D] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#17191D] pb-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D9252A]">
              Catálogo · {activeCategory ? activeCategory.number : 'geral'}
            </p>
            <h2 className="mt-1 text-3xl font-extrabold leading-none tracking-[-0.035em] text-[#17191D] sm:text-4xl">
              {activeCategory ? activeCategory.name : 'Todos os produtos'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5A5D66]">
              {activeCategory
                ? activeCategory.description
                : 'Consulte a especificação, monte a lista e confirme disponibilidade e valores com a equipe.'}
            </p>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737780]">
            {results.length} itens · {visible.length} na página
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="grid gap-3 border-b border-[#E5E7EB] py-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          <label className="block lg:col-span-4">
            <span className="mb-1 block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#9BA0AA]">
              Buscar
            </span>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737780]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Produto, marca, código ou SAE"
                aria-label="Buscar no catálogo"
                className="h-9 w-full border-0 border-b border-[#C3C7CF] bg-transparent pl-6 pr-6 text-sm text-[#17191D] placeholder:text-[#9BA0AA] focus:border-[#17191D] focus:outline-none focus:ring-0"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#737780]"
                  aria-label="Limpar busca"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </label>

          <SelectField
            label="Família"
            value={filters.categoryId || ''}
            onChange={(v) => setCategory(v || null)}
            options={CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
            allLabel="Todas"
          />
          <SelectField
            label="Marca"
            value={filters.brands[0] || ''}
            onChange={(v) => selectOne('brands', v)}
            options={facets.brands.map((b) => ({ value: b.value, label: `${b.value} (${b.count})` }))}
            allLabel="Todas"
          />
          <SelectField
            label="Viscosidade"
            value={filters.viscosities[0] || ''}
            onChange={(v) => selectOne('viscosities', v)}
            options={facets.viscosities.map((v) => ({ value: v.value, label: `${v.value} (${v.count})` }))}
            allLabel="Todas"
            mono
          />
          <SelectField
            label="Ordenar"
            value={filters.sortBy}
            onChange={(v) => setFilters((prev) => ({ ...prev, sortBy: v as FilterState['sortBy'] }))}
            options={[
              { value: 'relevance', label: 'Relevância' },
              { value: 'alpha-asc', label: 'A–Z' },
              { value: 'alpha-desc', label: 'Z–A' },
            ]}
            allLabel={null}
          />
        </form>

        {activeCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E7EB] py-2.5">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#9BA0AA]">
              Filtros ativos
            </span>
            {activeCategory && (
              <ActiveChip label={activeCategory.name} onRemove={() => setCategory(null)} />
            )}
            {filters.searchQuery.trim() && (
              <ActiveChip
                label={`“${filters.searchQuery}”`}
                onRemove={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
              />
            )}
            {filters.brands.map((b) => (
              <ActiveChip key={b} label={b} onRemove={() => selectOne('brands', '')} />
            ))}
            {filters.viscosities.map((v) => (
              <ActiveChip key={v} label={v} onRemove={() => selectOne('viscosities', '')} mono />
            ))}
            {filters.applications.map((a) => (
              <ActiveChip key={a} label={a} onRemove={() => selectOne('applications', '')} />
            ))}
            {filters.specifications.map((s) => (
              <ActiveChip key={s} label={s} onRemove={() => selectOne('specifications', '')} />
            ))}
            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#D9252A] hover:underline"
            >
              Limpar tudo
            </button>
          </div>
        )}

        {results.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-extrabold text-[#17191D]">Nenhum item nesta combinação</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#737780]">
              Ajuste os filtros ou peça a indicação da equipe. A CEDEP confirma a especificação
              certa para o seu veículo.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <button
                type="button"
                onClick={onResetFilters}
                className="h-11 rounded-[10px] bg-[#17191D] px-5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                Limpar filtros
              </button>
              <a
                href={buildGeneralInquiryWhatsAppUrl('indicação de produto')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#16A34A] px-5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-x-5 gap-y-9 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i + 1} />
              ))}
            </div>

            {remaining > 0 && (
              <div className="mt-10 flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + STEP)}
                  className="inline-flex h-11 items-center gap-2 border-b-2 border-[#17191D] px-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#17191D] transition-colors hover:border-[#D9252A] hover:text-[#D9252A]"
                >
                  Carregar mais {Math.min(STEP, remaining)} itens
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-[10px] text-[#9BA0AA]">
                  {visible.length} de {results.length}
                </span>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

const SelectField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel: string | null;
  mono?: boolean;
}> = ({ label, value, onChange, options, allLabel, mono }) => (
  <label className="block lg:col-span-2">
    <span className="mb-1 block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#9BA0AA]">
      {label}
    </span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`h-9 w-full cursor-pointer rounded-none border-0 border-b border-[#C3C7CF] bg-transparent px-0 text-xs font-bold text-[#17191D] focus:border-[#17191D] focus:outline-none focus:ring-0 ${
        mono ? 'font-mono' : ''
      }`}
    >
      {allLabel !== null && <option value="">{allLabel}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </label>
);

const ActiveChip: React.FC<{ label: string; onRemove: () => void; mono?: boolean }> = ({
  label,
  onRemove,
  mono,
}) => (
  <span
    className={`inline-flex items-center gap-1 border-b border-[#202C70] pb-0.5 text-[10px] font-bold text-[#202C70] ${
      mono ? 'font-mono' : ''
    }`}
  >
    {label}
    <button type="button" onClick={onRemove} aria-label={`Remover ${label}`} className="hover:text-[#D9252A]">
      <X className="h-3 w-3" aria-hidden="true" />
    </button>
  </span>
);
