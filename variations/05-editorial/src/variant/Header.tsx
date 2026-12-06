import React, { useEffect, useRef, useState } from 'react';
import { Search, ShoppingCart, Heart, Menu, X, MessageCircle, ArrowRight, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { productMatchesSearch } from '../utils/catalogSearch';
import { Product } from '../types/product';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCatalog: () => void;
  onSelectCategory: (id: string | null) => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onOpenCatalog,
  onSelectCategory,
  onGoHome,
}) => {
  const {
    products,
    totalUnits,
    favoriteIds,
    setIsCartOpen,
    setIsFavoritesOpen,
    setIsMobileCategoriesOpen,
    setSelectedProduct,
  } = useShop();

  const [query, setQuery] = useState(searchQuery);
  const [focused, setFocused] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setQuery(searchQuery), [searchQuery]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileSearch ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileSearch]);

  const suggestions: Product[] = React.useMemo(() => {
    if (query.trim().length < 2) return [];
    return products
      .map((p) => ({ p, ...productMatchesSearch(p, query) }))
      .filter((r) => r.matches)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((r) => r.p);
  }, [query, products]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    onSearchChange(query);
    setFocused(false);
    setMobileSearch(false);
    onOpenCatalog();
  };

  const pickTerm = (term: string) => {
    setQuery(term);
    onSearchChange(term);
    setFocused(false);
    setMobileSearch(false);
    onOpenCatalog();
  };

  const pickProduct = (p: Product) => {
    setFocused(false);
    setMobileSearch(false);
    setSelectedProduct(p);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-header border-b border-[#E5E7EB]' : 'border-b border-[#E5E7EB]/70'
      }`}
    >
      {/* Utility bar */}
      <div className="hidden bg-[#17191D] text-white lg:block">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between gap-4 px-8 text-[11px]">
          <div className="flex items-center gap-3 uppercase tracking-[0.08em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9252A]" aria-hidden="true" />
            <span className="font-semibold text-[#CFD0D5]">Rodrigo Augusto · CEDEP Lubrificantes</span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="font-medium text-[#A8A7AE]">Desde 1982</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white/80 transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Central de cotação
            </a>
            <a
              href="tel:+5573991999147"
              className="inline-flex items-center gap-1.5 font-medium text-white/60 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              (73) 99199-9147
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-3 lg:h-[74px] lg:gap-6">
          <button
            type="button"
            onClick={onGoHome}
            className="flex shrink-0 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#202C70]"
            aria-label="CEDEP Lubrificantes — início"
          >
            <img
              src="/images/cedep-logo-header.png?v=2"
              alt="CEDEP Lubrificantes — Desde 1982"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </button>

          <div ref={boxRef} className="relative hidden flex-1 md:block">
            <form onSubmit={submit} className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  onSearchChange(e.target.value);
                }}
                onFocus={() => setFocused(true)}
                placeholder="Buscar produto, marca ou viscosidade — ex: Mobil 20W-50"
                aria-label="Buscar no catálogo"
                className="h-11 w-full rounded-[10px] border border-[#E5E7EB] bg-[#F4F5F7] pl-10 pr-24 text-sm text-[#17191D] placeholder:text-[#737780] focus:border-[#202C70] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#202C70]/10"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-md bg-[#202C70] px-3.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#182157]"
              >
                Buscar
              </button>
            </form>

            {focused && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-xl">
                {query.trim().length < 2 ? (
                  <div className="p-4">
                    <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#737780]">
                      Buscas rápidas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Mobil 20W-50', '5W-30', '15W-40', 'Filtro de óleo', 'WD-40', 'Arla 32'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => pickTerm(t)}
                          className="rounded-md border border-[#E5E7EB] bg-[#F4F5F7] px-3 py-1.5 text-xs font-medium text-[#17191D] transition-colors hover:border-[#202C70]/40 hover:text-[#202C70]"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : suggestions.length ? (
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F4F5F7] px-4 py-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#737780]">
                        Produtos
                      </span>
                      <button
                        type="button"
                        onClick={submit}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D9252A] hover:underline"
                      >
                        Ver no catálogo <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                    <ul className="max-h-80 divide-y divide-[#E5E7EB] overflow-y-auto">
                      {suggestions.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => pickProduct(p)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F4F5F7]"
                          >
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-bold text-[#17191D]">
                                {p.brand} — {p.name}
                              </span>
                              <span className="block truncate text-xs text-[#737780]">
                                {p.categoryName}
                              </span>
                            </span>
                            {p.viscosities[0] && (
                              <span className="shrink-0 rounded border border-[#E5E7EB] bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#17191D]">
                                {p.viscosities[0]}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="p-5 text-center">
                    <p className="text-sm font-bold text-[#17191D]">Nada encontrado para “{query}”</p>
                    <p className="mt-1 text-xs text-[#737780]">
                      Tente outra marca, viscosidade ou envie sua dúvida no WhatsApp.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsMobileCategoriesOpen(true)}
              className="hidden h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold text-[#17191D] transition-colors hover:bg-[#F4F5F7] lg:inline-flex"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              Departamentos
            </button>

            <button
              type="button"
              onClick={() => setMobileSearch(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#17191D] transition-colors hover:bg-[#F4F5F7] md:hidden"
              aria-label="Abrir busca"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsFavoritesOpen(true)}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#17191D] transition-colors hover:bg-[#F4F5F7]"
              aria-label={`Abrir favoritos (${favoriteIds.length})`}
            >
              <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
              {favoriteIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D9252A] px-1 text-[9px] font-extrabold text-white">
                  {favoriteIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#17191D] px-3 text-white transition-colors hover:bg-[#202C70] sm:px-4"
              aria-label={`Abrir orçamento com ${totalUnits} unidades`}
            >
              <div className="relative">
                <ShoppingCart className="h-[18px] w-[18px]" aria-hidden="true" />
                <span className="absolute -right-2.5 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D9252A] px-1 text-[9px] font-extrabold text-white">
                  {totalUnits}
                </span>
              </div>
              <span className="hidden text-xs font-bold sm:inline">Meu orçamento</span>
            </button>

            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-lg bg-[#16A34A] px-3 text-white transition-colors hover:bg-[#15803D] xl:inline-flex"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="text-xs font-bold">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile category pills */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2.5 md:hidden">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="shrink-0 rounded-full border border-[#17191D] bg-[#17191D] px-3 py-1.5 text-[11px] font-bold text-white"
          >
            Tudo
          </button>
          {CATEGORIES.slice(0, 7).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c.id)}
              className="shrink-0 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#17191D]"
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </div>

      {mobileSearch && (
        <div className="fixed inset-0 z-50 bg-black/60 md:hidden" onClick={() => setMobileSearch(false)}>
          <div className="bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={submit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737780]" aria-hidden="true" />
                <input
                  ref={inputRef}
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    onSearchChange(e.target.value);
                  }}
                  placeholder="Produto, marca ou viscosidade..."
                  aria-label="Buscar no catálogo"
                  className="h-11 w-full rounded-lg border-2 border-[#202C70] bg-[#F4F5F7] pl-9 pr-9 text-sm text-[#17191D] focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      onSearchChange('');
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#737780]"
                    aria-label="Limpar busca"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button type="submit" className="h-11 rounded-lg bg-[#202C70] px-4 text-xs font-bold uppercase tracking-wider text-white">
                Buscar
              </button>
              <button type="button" onClick={() => setMobileSearch(false)} aria-label="Fechar busca" className="p-2 text-[#737780]">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-3.5 border-t border-[#E5E7EB] pt-3">
              {query.trim().length < 2 ? (
                <>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#737780]">Buscas rápidas</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Mobil 20W-50', '5W-30', '15W-40', 'Filtro de óleo', 'WD-40', 'Arla 32'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => pickTerm(t)}
                        className="rounded-md border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 py-1.5 text-xs font-semibold text-[#17191D]"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <ul className="max-h-72 divide-y divide-[#E5E7EB] overflow-y-auto">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => pickProduct(p)}
                        className="flex w-full items-center justify-between gap-2 py-2.5 text-left"
                      >
                        <span className="truncate text-xs font-bold text-[#17191D]">
                          {p.brand} — {p.name}
                        </span>
                        {p.viscosities[0] && (
                          <span className="shrink-0 rounded bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#202C70]">
                            {p.viscosities[0]}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                  {suggestions.length === 0 && (
                    <li className="py-3 text-center text-xs text-[#737780]">
                      Nenhum produto direto. Pressione Buscar para ver o catálogo.
                    </li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

    </header>
  );
};
