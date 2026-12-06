import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Filter,
  LayoutGrid,
  Plus,
  Rows3,
  X,
  Search,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  SlidersHorizontal,
  CheckSquare,
  Square,
  PackageSearch,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { useBackButtonClose } from '../hooks/useBackButtonClose';
import { FilterState, Product, ProductVariation } from '../types/product';
import { extractAvailableFacets, filterAndSortProducts, normalizeCompact } from '../utils/catalogSearch';
import { ProductCard } from './ProductCard';
import { CategoryIcon } from './CategoryIcon';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';

interface CatalogSectionProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onResetFilters: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  filters,
  setFilters,
  onResetFilters,
}) => {
  const { products, isLoadingProducts, setSelectedProduct, addToCart } = useShop();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  useBackButtonClose(isMobileFilterOpen, () => setIsMobileFilterOpen(false));
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('grid');
  const [addedId, setAddedId] = useState<string | null>(null);
  const addedTimerRef = useRef<number>();
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    categories: true,
    brands: true,
    viscosities: true,
    productTypes: false,
    specifications: false,
    applications: false,
    variations: false,
  });

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Dynamically extract facets relevant to the selected category
  const facets = React.useMemo(
    () => extractAvailableFacets(products, filters.categoryId),
    [products, filters.categoryId]
  );

  // Filtered and sorted products
  const matchingProducts = React.useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters]
  );

  // Pagination: 20 products per page (matches technical table density)
  const ITEMS_PER_PAGE = 20;
  const [currentPage, setCurrentPage] = useState(1);

  React.useEffect(() => () => window.clearTimeout(addedTimerRef.current), []);

  // Reset to first page when any filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(matchingProducts.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = React.useMemo(
    () => matchingProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [matchingProducts, startIndex]
  );

  // Variação a pré-selecionar: pela faceta de variação, senão pela viscosidade buscada
  const preferredVariations = React.useMemo(() => {
    const map: Record<string, ProductVariation> = {};
    const q = normalizeCompact(filters.searchQuery);
    const varFilters = filters.variations.map(normalizeCompact);
    for (const p of matchingProducts) {
      let pick: ProductVariation | undefined;
      if (varFilters.length) {
        pick = p.variations.find((v) => varFilters.includes(normalizeCompact(v.label)));
      }
      if (!pick && q) {
        pick = p.variations.find((v) => q.includes(normalizeCompact(v.label)) && normalizeCompact(v.label).length >= 4);
      }
      if (pick) map[p.id] = pick;
    }
    return map;
  }, [matchingProducts, filters.searchQuery, filters.variations]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const catalogEl = document.getElementById('catalogo-produtos');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickAdd = (p: Product) => {
    const variation = preferredVariations[p.id] || p.variations[0];
    if (!variation) return;
    addToCart(p, variation, 1);
    setAddedId(p.id);
    window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => setAddedId(null), 1200);
  };

  const activeCategory = filters.categoryId ? CATEGORY_MAP[filters.categoryId] : null;

  const toggleArrayFilter = (
    field: 'brands' | 'productTypes' | 'viscosities' | 'specifications' | 'applications' | 'variations',
    value: string
  ) => {
    setFilters((prev) => {
      const exists = prev[field].includes(value);
      const next = exists ? prev[field].filter((v) => v !== value) : [...prev[field], value];
      return { ...prev, [field]: next };
    });
  };

  const handleCategoryChange = (catId: string | null) => {
    setFilters((prev) => ({
      ...prev,
      categoryId: catId,
      // Reset sub-filters that may not apply to the new category
      productTypes: [],
      viscosities: [],
      specifications: [],
      applications: [],
      variations: [],
    }));
  };

  const activeFilterCount =
    (filters.categoryId ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0) +
    filters.brands.length +
    filters.productTypes.length +
    filters.viscosities.length +
    filters.specifications.length +
    filters.applications.length +
    filters.variations.length +
    (filters.onlyFeatured ? 1 : 0) +
    (filters.onlyOpportunities ? 1 : 0);

  const renderFilterSidebarContent = () => (
    <div className="space-y-5">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#202C70]" aria-hidden="true" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#17191D]">
            Filtros Avançados
          </h3>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D9252A] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Limpar ({activeFilterCount})</span>
          </button>
        )}
      </div>

      {/* 1. Categories Filter */}
      <div className="border-b border-[#E5E7EB] pb-4">
        <button
          type="button"
          onClick={() => toggleGroup('categories')}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
        >
          <span>Categoria ({CATEGORIES.length})</span>
          {expandedGroups.categories ? (
            <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
          )}
        </button>

        {expandedGroups.categories && (
          <div className="space-y-1 max-h-72 overflow-y-auto custom-scrollbar pr-1">
            <button
              type="button"
              onClick={() => handleCategoryChange(null)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${filters.categoryId === null
                ? 'bg-[#202C70] text-white'
                : 'text-[#17191D] hover:bg-[#F4F5F7]'
                }`}
            >
              <span>Todas as Categorias</span>
              {isLoadingProducts ? (
                <span
                  className={`skeleton inline-block h-3 w-7 rounded shrink-0 ${filters.categoryId === null ? 'opacity-30' : ''}`}
                  aria-hidden="true"
                />
              ) : (
                <span className="font-mono text-[11px] opacity-80">{products.length}</span>
              )}
            </button>

            {CATEGORIES.map((cat, idx) => {
              const isSelected = filters.categoryId === cat.id;
              const count = products.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${isSelected
                    ? 'bg-[#202C70] text-white font-bold'
                    : 'text-[#17191D] hover:bg-[#F4F5F7]'
                    }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <CategoryIcon
                      iconName={cat.iconName}
                      className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-sky-300' : 'text-[#202C70]'
                        }`}
                    />
                    <span className="truncate">
                      {cat.number}. {cat.name}
                    </span>
                  </span>
                  {isLoadingProducts ? (
                    <span
                      className={`skeleton inline-block h-3 w-6 rounded shrink-0 ${isSelected ? 'opacity-30' : ''}`}
                      style={{ '--skeleton-delay': `${idx * 40}ms` } as React.CSSProperties}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="font-mono text-[11px] opacity-75 shrink-0">{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {isLoadingProducts ? (
        <div className="space-y-5" aria-hidden="true">
          <div className="border-b border-[#E5E7EB] pb-4">
            <span className="skeleton block h-3 w-36 rounded mb-3" />
            <div className="flex flex-wrap gap-1.5">
              {[56, 68, 52, 64, 60, 54, 70, 58].map((w, i) => (
                <span
                  key={i}
                  className="skeleton block h-7 rounded-md"
                  style={{ width: `${w}px`, '--skeleton-delay': `${i * 50}ms` } as React.CSSProperties}
                />
              ))}
            </div>
          </div>
          <div>
            <span className="skeleton block h-3 w-24 rounded mb-3" />
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between gap-2 px-1">
                  <span
                    className="skeleton block h-3.5 w-32 rounded"
                    style={{ '--skeleton-delay': `${i * 50}ms` } as React.CSSProperties}
                  />
                  <span
                    className="skeleton block h-3 w-6 rounded"
                    style={{ '--skeleton-delay': `${i * 50}ms` } as React.CSSProperties}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
      {/* 2. Viscosities Filter (Only shown if relevant to the selected category!) */}
      {facets.viscosities.length > 0 && (
        <div className="border-b border-[#E5E7EB] pb-4">
          <button
            type="button"
            onClick={() => toggleGroup('viscosities')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Viscosidade / Grau ({facets.viscosities.length})</span>
            {expandedGroups.viscosities ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.viscosities && (
            <div className="flex flex-wrap gap-1.5">
              {facets.viscosities.map(({ value, count }) => {
                const active = filters.viscosities.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('viscosities', value)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold border transition-all cursor-pointer ${active
                      ? 'btn-add-cart border-[#f57c00]/60'
                      : 'bg-[#F4F5F7] hover:bg-[#EEF1FA] text-[#17191D] border-[#E5E7EB]'
                      }`}
                  >
                    {value} <span className="text-[10px] opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 3. Brands Filter */}
      {facets.brands.length > 0 && (
        <div className="border-b border-[#E5E7EB] pb-4">
          <button
            type="button"
            onClick={() => toggleGroup('brands')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Marca ({facets.brands.length})</span>
            {expandedGroups.brands ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.brands && (
            <div className="space-y-1 max-h-56 overflow-y-auto custom-scrollbar pr-1">
              {facets.brands.map(({ value, count }) => {
                const checked = filters.brands.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('brands', value)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#F4F5F7] text-xs text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#D9252A] shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[#737780] shrink-0" aria-hidden="true" />
                      )}
                      <span className={checked ? 'font-bold text-[#17191D]' : 'text-[#17191D]'}>
                        {value}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-[#737780]">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 4. Product Type Filter */}
      {facets.productTypes.length > 1 && (
        <div className="border-b border-[#E5E7EB] pb-4">
          <button
            type="button"
            onClick={() => toggleGroup('productTypes')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Tipo de Produto ({facets.productTypes.length})</span>
            {expandedGroups.productTypes ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.productTypes && (
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {facets.productTypes.map(({ value, count }) => {
                const checked = filters.productTypes.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('productTypes', value)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#F4F5F7] text-xs text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#202C70] shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[#737780] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{value}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#737780] shrink-0">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. Technical Specifications Filter */}
      {facets.specifications.length > 0 && (
        <div className="border-b border-[#E5E7EB] pb-4">
          <button
            type="button"
            onClick={() => toggleGroup('specifications')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Especificação Técnica ({facets.specifications.length})</span>
            {expandedGroups.specifications ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.specifications && (
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {facets.specifications.map(({ value, count }) => {
                const checked = filters.specifications.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('specifications', value)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#F4F5F7] text-xs text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#202C70] shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[#737780] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{value}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#737780] shrink-0">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 6. Application Filter */}
      {facets.applications.length > 1 && (
        <div className="border-b border-[#E5E7EB] pb-4">
          <button
            type="button"
            onClick={() => toggleGroup('applications')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Aplicação ({facets.applications.length})</span>
            {expandedGroups.applications ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.applications && (
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {facets.applications.map(({ value, count }) => {
                const checked = filters.applications.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('applications', value)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#F4F5F7] text-xs text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#202C70] shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[#737780] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{value}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#737780] shrink-0">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 7. Product Variations Filter */}
      {facets.variations.length > 1 && (
        <div>
          <button
            type="button"
            onClick={() => toggleGroup('variations')}
            className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#17191D] mb-2.5 cursor-pointer"
          >
            <span>Variações ({facets.variations.length})</span>
            {expandedGroups.variations ? (
              <ChevronUp className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#737780]" aria-hidden="true" />
            )}
          </button>

          {expandedGroups.variations && (
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {facets.variations.map(({ value, count }) => {
                const checked = filters.variations.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayFilter('variations', value)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#F4F5F7] text-xs text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#202C70] shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[#737780] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{value}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#737780] shrink-0">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
        </>
      )}
    </div>
  );

  return (
    <section id="catalogo-produtos" className="py-8 sm:py-12 bg-[#F4F5F7] border-t border-[#E5E7EB]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Technical Index Header */}
        <div className="mb-5 flex flex-col gap-3 border-b-2 border-[#17191D] pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#17191D] sm:text-2xl">
              Tabela completa de produtos
            </h2>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#5A5D66]">
              Consulte por código, marca, viscosidade ou aplicação. Monte a lista e receba a
              confirmação de disponibilidade e valores pelo WhatsApp.
            </p>
          </div>
          {isLoadingProducts ? (
            <div className="flex items-center gap-2" role="status">
              <span className="skeleton block h-3.5 w-32 rounded" aria-hidden="true" />
              <span className="sr-only">Carregando catálogo de produtos...</span>
            </div>
          ) : (
            <p className="font-mono text-[11px] tabular-nums text-[#5A5D66]">
              <strong className="text-[#17191D]">{matchingProducts.length}</strong> itens · pág. {currentPage}/{totalPages}
            </p>
          )}
        </div>

        {/* Search, Filter, Sort & View Mode Toolbar */}
        <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative w-full lg:flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.searchQuery}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
              }
              placeholder="Código, nome, marca"
              aria-label="Filtrar produtos na listagem"
              className="h-10 w-full rounded border border-[#D7DAE0] bg-white pl-9 pr-8 text-xs text-[#17191D] focus:border-[#202C70] focus:outline-none"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#737780] hover:text-[#17191D] cursor-pointer"
                aria-label="Limpar termo de busca"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded border border-[#202C70] bg-[#202C70] px-2.5 sm:px-3 text-[11px] font-bold text-white lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filtros
              {activeFilterCount > 0 && (
                <span className="rounded-sm bg-[#D9252A] px-1.5 py-0.5 text-[10px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as FilterState['sortBy'],
                }))
              }
              aria-label="Ordenar produtos"
              className="h-10 min-w-0 cursor-pointer rounded border border-[#D7DAE0] bg-white px-2 sm:px-2.5 text-[11px] font-bold text-[#17191D] focus:border-[#202C70] focus:outline-none"
            >
              <option value="relevance">Relevância</option>
              <option value="alpha-asc">A–Z</option>
              <option value="alpha-desc">Z–A</option>
            </select>

            <div className="ml-auto inline-flex shrink-0 overflow-hidden rounded border border-[#D7DAE0] bg-white">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex h-10 items-center gap-1.5 px-2.5 sm:px-3 text-[11px] font-bold cursor-pointer ${viewMode === 'table'
                  ? 'bg-[#17191D] text-white'
                  : 'text-[#17191D] hover:bg-[#F4F5F7]'
                  }`}
              >
                <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
                Tabela
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex h-10 items-center gap-1.5 px-2.5 sm:px-3 text-[11px] font-bold cursor-pointer ${viewMode === 'grid'
                  ? 'bg-[#17191D] text-white'
                  : 'text-[#17191D] hover:bg-[#F4F5F7]'
                  }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Grade
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters Chips Row */}
        {activeFilterCount > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737780]">
              Ativos
            </span>

            {activeCategory && (
              <span className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]">
                <span>{activeCategory.name}</span>
                <button
                  type="button"
                  onClick={() => handleCategoryChange(null)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover filtro de categoria ${activeCategory.name}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            )}

            {filters.searchQuery.trim() && (
              <span className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]">
                <span>“{filters.searchQuery}”</span>
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label="Remover filtro de busca"
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            )}

            {filters.viscosities.map((v) => (
              <span
                key={v}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 font-mono text-[10px] font-bold text-[#202C70]"
              >
                <span>{v}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('viscosities', v)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover viscosidade ${v}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            {filters.brands.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]"
              >
                <span>{b}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('brands', b)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover marca ${b}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            {filters.productTypes.map((pt) => (
              <span
                key={pt}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]"
              >
                <span>{pt}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('productTypes', pt)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover tipo ${pt}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            {filters.specifications.map((sp) => (
              <span
                key={sp}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]"
              >
                <span>{sp}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('specifications', sp)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover especificação ${sp}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            {filters.applications.map((ap) => (
              <span
                key={ap}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]"
              >
                <span>{ap}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('applications', ap)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover aplicação ${ap}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            {filters.variations.map((vr) => (
              <span
                key={vr}
                className="inline-flex items-center gap-1 rounded-sm border border-[#202C70]/25 bg-[#EEF1FA] px-2 py-0.5 text-[10px] font-bold text-[#202C70]"
              >
                <span>{vr}</span>
                <button
                  type="button"
                  onClick={() => toggleArrayFilter('variations', vr)}
                  className="text-[#202C70]/60 hover:text-[#D9252A] cursor-pointer"
                  aria-label={`Remover variação ${vr}`}
                >
                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto text-[11px] font-bold text-[#D9252A] hover:underline cursor-pointer"
            >
              Limpar todos
            </button>
          </div>
        )}

        {/* Main Two-Column Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Sidebar (3 cols) */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-md border border-[#D7DAE0] p-4 sticky top-28">
            {renderFilterSidebarContent()}
          </aside>

          {/* Product Table / Grid Area (9 cols) */}
          <div className="min-w-0 lg:col-span-9" aria-busy={isLoadingProducts}>
            {isLoadingProducts ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4" role="status" aria-label="Carregando produtos">
                  <span className="sr-only">Carregando catálogo de produtos...</span>
                  {Array.from({ length: 8 }).map((_, idx) => {
                    const delay = { '--skeleton-delay': `${idx * 80}ms` } as React.CSSProperties;
                    return (
                      <div
                        key={idx}
                        aria-hidden="true"
                        className="bg-white rounded-xl border border-[#E5E7EB] shadow-card flex flex-col overflow-hidden"
                      >
                        <div className="relative h-32 sm:h-48 border-b border-[#E5E7EB]/80 bg-[#F8F9FB] p-2 sm:p-3">
                          <div className="skeleton h-full w-full rounded-lg" style={delay} />
                        </div>
                        <div className="p-2 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="skeleton h-2.5 w-2/3 rounded" style={delay} />
                              <span className="skeleton h-2.5 w-8 rounded" style={delay} />
                            </div>
                            <span className="skeleton block h-3.5 sm:h-4 w-full rounded" style={delay} />
                            <span className="skeleton block h-3.5 sm:h-4 w-4/5 rounded" style={delay} />
                            <span className="skeleton hidden sm:block h-3 w-11/12 rounded" style={delay} />
                          </div>
                          <div className="pt-2 sm:pt-2.5 border-t border-[#E5E7EB]">
                            <span className="skeleton block h-9 sm:h-11 w-full rounded-xl" style={delay} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div role="status" aria-label="Carregando produtos">
                  <span className="sr-only">Carregando catálogo de produtos...</span>
                  {/* Desktop Table Skeleton */}
                  <div className="hidden overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:block" aria-hidden="true">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[820px] border-collapse text-left">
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
                          {Array.from({ length: 8 }).map((_, idx) => {
                            const delay = { '--skeleton-delay': `${idx * 60}ms` } as React.CSSProperties;
                            return (
                              <tr key={idx}>
                                <td className="px-3 py-3"><span className="skeleton block h-3 w-10 rounded" style={delay} /></td>
                                <td className="px-3 py-3 space-y-1.5">
                                  <span className="skeleton block h-3.5 w-56 rounded" style={delay} />
                                  <span className="skeleton block h-2.5 w-20 rounded" style={delay} />
                                </td>
                                <td className="px-3 py-3"><span className="skeleton block h-3 w-28 rounded" style={delay} /></td>
                                <td className="px-3 py-3"><span className="skeleton block h-5 w-14 rounded-sm" style={delay} /></td>
                                <td className="px-3 py-3"><span className="skeleton block h-3 w-12 rounded" style={delay} /></td>
                                <td className="px-3 py-3"><span className="skeleton block h-3 w-24 rounded" style={delay} /></td>
                                <td className="px-3 py-3">
                                  <div className="flex items-center justify-end gap-1">
                                    <span className="skeleton h-8 w-8 rounded" style={delay} />
                                    <span className="skeleton h-8 w-16 rounded-lg" style={delay} />
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {/* Mobile List Skeleton */}
                  <ul className="divide-y divide-[#E5E7EB] overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:hidden" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, idx) => {
                      const delay = { '--skeleton-delay': `${idx * 65}ms` } as React.CSSProperties;
                      return (
                        <li key={idx} className="p-3 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 space-y-1.5">
                              <span className="skeleton block h-2.5 w-24 rounded" style={delay} />
                              <span className="skeleton block h-3.5 w-4/5 rounded" style={delay} />
                            </div>
                            <span className="skeleton h-8 w-8 shrink-0 rounded-lg" style={delay} />
                          </div>
                          <div className="flex gap-1.5">
                            <span className="skeleton h-4 w-12 rounded-sm" style={delay} />
                            <span className="skeleton h-4 w-10 rounded-sm" style={delay} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )
            ) : matchingProducts.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        preferredVariation={preferredVariations[product.id]}
                        compact
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    {/* Desktop Technical Table */}
                    <div className="hidden overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:block">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[820px] border-collapse text-left">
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
                            {paginatedProducts.map((p) => (
                              <tr key={p.id} className="group transition-colors hover:bg-[#F8F9FB]">
                                <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[#737780]">
                                  {p.code}
                                </td>
                                <td className="px-3 py-2.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedProduct(p)}
                                    title={p.name}
                                    className="line-clamp-2 text-left text-[13px] font-bold leading-snug text-[#17191D] group-hover:text-[#202C70] cursor-pointer"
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
                                      className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D7DAE0] text-[#202C70] transition-colors hover:border-[#202C70] cursor-pointer"
                                    >
                                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => quickAdd(p)}
                                      aria-label={`Adicionar ${p.name} ao orçamento`}
                                      className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${addedId === p.id
                                        ? 'bg-emerald-600 text-white'
                                        : 'btn-add-cart'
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

                    {/* Mobile Compact Technical List */}
                    <ul className="divide-y divide-[#E5E7EB] overflow-hidden rounded-md border border-[#D7DAE0] bg-white md:hidden">
                      {paginatedProducts.map((p) => (
                        <li key={p.id} className="p-3">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(p)}
                              className="min-w-0 text-left cursor-pointer"
                            >
                              <span className="block font-mono text-[10px] text-[#737780]">
                                {p.code} · {p.brand}
                              </span>
                              <span
                                title={p.name}
                                className="mt-0.5 line-clamp-2 text-[13px] font-bold leading-snug text-[#17191D]"
                              >
                                {p.name}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => quickAdd(p)}
                              aria-label={`Adicionar ${p.name} ao orçamento`}
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer ${addedId === p.id
                                ? 'bg-emerald-600 text-white'
                                : 'btn-add-cart'
                                }`}
                            >
                              {addedId === p.id ? (
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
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

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Navegação de páginas do catálogo"
                    className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-3"
                  >
                    {/* Numeric Page Buttons */}
                    <div className="flex w-full sm:w-auto items-center justify-center gap-1 sm:gap-1.5">
                      {(() => {
                        const items: (number | 'left-ellipsis' | 'right-ellipsis')[] = [];
                        if (totalPages <= 8) {
                          for (let p = 1; p <= totalPages; p++) items.push(p);
                        } else if (currentPage <= 4) {
                          items.push(1, 2, 3, 4, 5, 6, 'right-ellipsis', totalPages);
                        } else if (currentPage >= totalPages - 3) {
                          items.push(
                            1,
                            'left-ellipsis',
                            totalPages - 5,
                            totalPages - 4,
                            totalPages - 3,
                            totalPages - 2,
                            totalPages - 1,
                            totalPages
                          );
                        } else {
                          items.push(
                            1,
                            'left-ellipsis',
                            currentPage - 1,
                            currentPage,
                            currentPage + 1,
                            'right-ellipsis',
                            totalPages
                          );
                        }

                        return items.map((item) => {
                          if (typeof item !== 'number') {
                            return (
                              <span
                                key={item}
                                className="px-1 text-[#737780] text-xs font-bold select-none"
                              >
                                ...
                              </span>
                            );
                          }

                          const isCurrent = item === currentPage;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => handlePageChange(item)}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`min-w-[36px] h-9 sm:min-w-[40px] sm:h-10 px-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center select-none ${isCurrent
                                ? 'bg-[#202C70] text-white shadow-sm ring-2 ring-[#202C70]/30'
                                : 'bg-white border border-[#E5E7EB] text-[#17191D] hover:bg-[#F4F5F7] hover:border-[#CBD5E1]'
                                }`}
                            >
                              {item}
                            </button>
                          );
                        });
                      })()}
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                        disabled={currentPage === 1}
                        className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-all cursor-pointer ${currentPage === 1
                          ? 'border-[#E5E7EB] text-[#A0A4AB] bg-[#F4F5F7] cursor-not-allowed opacity-60'
                          : 'border-[#E5E7EB] bg-white text-[#17191D] hover:bg-[#F4F5F7] hover:border-[#CBD5E1] shadow-xs active:scale-95'
                          }`}
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Anterior</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-all cursor-pointer ${currentPage === totalPages
                          ? 'border-[#E5E7EB] text-[#A0A4AB] bg-[#F4F5F7] cursor-not-allowed opacity-60'
                          : 'border-[#E5E7EB] bg-white text-[#17191D] hover:bg-[#F4F5F7] hover:border-[#CBD5E1] shadow-xs active:scale-95'
                          }`}
                      >
                        <span>Próxima</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            ) : (
              /* Proper No-Results State */
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 sm:p-12 text-center shadow-card">
                <div className="w-14 h-14 rounded-full bg-[#EEF1FA] text-[#202C70] flex items-center justify-center mx-auto mb-4">
                  <PackageSearch className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#17191D]">
                  Nenhum produto encontrado com esses filtros
                </h3>
                <p className="text-xs sm:text-sm text-[#737780] max-w-md mx-auto mt-1.5">
                  Não encontramos itens correspondentes à sua combinação atual de filtros ou busca.
                  Tente limpar os filtros ou consulte nossa equipe diretamente pelo WhatsApp.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="px-5 py-2.5 rounded-lg bg-[#202C70] hover:bg-[#182157] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Restaurar Catálogo Completo
                  </button>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl(
                      filters.searchQuery
                        ? `Consulta de disponibilidade para: ${filters.searchQuery}`
                        : 'Consulta de produto específico no catálogo'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Consultar Item no WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            key="catalog-filter-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-xs flex justify-end"
          >
            <motion.div
              key="catalog-filter-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl"
            >
              <div className="p-4 bg-[#202C70] text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">
                    Filtrar Catálogo ({matchingProducts.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Fechar filtros"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">{renderFilterSidebarContent()}</div>

              <div className="p-4 border-t border-[#E5E7EB] bg-[#F4F5F7] flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="flex-1 h-11 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] text-[#17191D] font-bold text-xs uppercase cursor-pointer"
                >
                  Limpar
                </button>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 h-11 rounded-xl btn-add-cart font-black text-xs uppercase tracking-wide cursor-pointer active:scale-[0.99]"
                >
                  Ver {matchingProducts.length} Produtos
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

