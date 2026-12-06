import React, { useMemo } from 'react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { CategoryIcon } from './CategoryIcon';

interface CategorySectionProps {
  selectedCategoryId: string | null;
  onSelectCategory: (catId: string | null) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  selectedCategoryId,
  onSelectCategory,
}) => {
  const { products, isLoadingProducts } = useShop();

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.categoryId, (map.get(p.categoryId) || 0) + 1));
    return map;
  }, [products]);

  return (
    <section id="categorias-grid" className="py-7 sm:py-10 bg-[#F4F5F7]" aria-busy={isLoadingProducts}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-3 sm:mb-4 flex items-end justify-between gap-3">
          <h2 className="text-base sm:text-xl font-extrabold text-[#17191D]">
            Departamentos
          </h2>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="text-xs font-bold text-[#202C70] hover:text-[#D9252A] cursor-pointer"
          >
            Ver tudo
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CATEGORIES.map((cat, idx) => {
            const isActive = selectedCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? null : cat.id)}
                className={`group flex items-center gap-2.5 rounded-lg border bg-white p-3 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-card-hover active:scale-[0.98] cursor-pointer select-none ${
                  isActive
                    ? 'border-[#202C70] ring-1 ring-[#202C70]/25 shadow-sm'
                    : 'border-[#E5E7EB] hover:border-[#202C70]/40'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#202C70] text-white'
                      : 'bg-[#EEF1FA] text-[#202C70] group-hover:bg-[#202C70] group-hover:text-white'
                  }`}
                >
                  <CategoryIcon iconName={cat.iconName} className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-bold text-[#17191D]">
                    {cat.shortName}
                  </span>
                  {isLoadingProducts ? (
                    <span
                      className="skeleton mt-1 block h-2.5 w-12 rounded"
                      style={{ '--skeleton-delay': `${idx * 40}ms` } as React.CSSProperties}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="block font-mono text-[10px] text-[#9BA0AA]">
                      {counts.get(cat.id) || 0} itens
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

