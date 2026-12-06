import React, { useCallback, useEffect, useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import { FilterState } from './types/product';
import { MobileNav } from './variant/MobileNav';
import { Header } from './variant/Header';
import { Hero } from './variant/Hero';
import { BrandIndex, CategoryIndex, ConsultedTable, ServiceBand } from './variant/HomeSections';
import { Catalog } from './variant/Catalog';
import { Case } from './components/ui/cases-with-infinite-scroll';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { MobileCategoryDrawer } from './components/MobileCategoryDrawer';
import { ToastNotification } from './components/ToastNotification';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  categoryId: null,
  brands: [],
  productTypes: [],
  viscosities: [],
  specifications: [],
  applications: [],
  variations: [],
  onlyFeatured: false,
  onlyOpportunities: false,
  sortBy: 'relevance',
};

const Storefront: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      ...INITIAL_FILTERS,
      categoryId: params.get('categoria') || null,
      searchQuery: params.get('busca') || '',
      brands: params.get('marca') ? [params.get('marca') as string] : [],
      viscosities: params.get('sae') ? [params.get('sae') as string] : [],
    };
  });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.categoryId) params.set('categoria', filters.categoryId);
    if (filters.searchQuery.trim()) params.set('busca', filters.searchQuery.trim());
    if (filters.brands.length === 1) params.set('marca', filters.brands[0]);
    if (filters.viscosities.length === 1) params.set('sae', filters.viscosities[0]);
    const qs = params.toString();
    window.history.replaceState(
      null,
      '',
      qs ? `${window.location.pathname}?${qs}` : window.location.pathname
    );
  }, [filters.categoryId, filters.searchQuery, filters.brands, filters.viscosities]);

  const scrollToCatalog = useCallback(() => {
    window.setTimeout(() => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleSelectCategory = useCallback(
    (catId: string | null) => {
      setFilters((prev) => ({
        ...prev,
        categoryId: catId,
        productTypes: [],
        viscosities: [],
        specifications: [],
        applications: [],
        variations: [],
      }));
      scrollToCatalog();
    },
    [scrollToCatalog]
  );

  const handleSelectBrand = useCallback(
    (brand: string) => {
      setFilters({ ...INITIAL_FILTERS, brands: [brand] });
      scrollToCatalog();
    },
    [scrollToCatalog]
  );

  const handleApply = useCallback(
    (preset: { searchQuery?: string; brand?: string; sae?: string; categoryId?: string | null }) => {
      setFilters({
        ...INITIAL_FILTERS,
        searchQuery: preset.searchQuery || '',
        brands: preset.brand ? [preset.brand] : [],
        viscosities: preset.sae ? [preset.sae] : [],
        categoryId: preset.categoryId || null,
      });
      scrollToCatalog();
    },
    [scrollToCatalog]
  );

  const handleOpenCatalog = useCallback(() => scrollToCatalog(), [scrollToCatalog]);

  const handleSearchChange = useCallback((q: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: q }));
  }, []);

  const handleResetFilters = useCallback(() => setFilters(INITIAL_FILTERS), []);

  const handleGoHome = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F7] pb-16 text-[#17191D] lg:pb-0">
      <Header
        searchQuery={filters.searchQuery}
        onSearchChange={handleSearchChange}
        onOpenCatalog={handleOpenCatalog}
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
      />

      <main className="flex-1">
        <Hero onOpenCatalog={handleOpenCatalog} onApply={handleApply} />
        <CategoryIndex onSelectCategory={handleSelectCategory} />
        <ConsultedTable />
        <ServiceBand onOpenCatalog={handleOpenCatalog} />
        <BrandIndex onSelectBrand={handleSelectBrand} />
        <Case onSelectBrand={handleSelectBrand} />
        <Catalog filters={filters} setFilters={setFilters} onResetFilters={handleResetFilters} />
        <TestimonialsSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <ProductDetailModal />
      <CartDrawer />
      <FavoritesDrawer />
      <MobileCategoryDrawer selectedCategoryId={filters.categoryId} onSelectCategory={handleSelectCategory} />
      <ToastNotification />
      <MobileNav onGoHome={handleGoHome} />
    </div>
  );
};

export function App() {
  return (
    <ShopProvider>
      <Storefront />
    </ShopProvider>
  );
}

export default App;
