import React from 'react';
import { Home, LayoutGrid, Heart, ShoppingCart, MessageCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';

interface MobileNavProps {
  onGoHome: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onGoHome }) => {
  const { totalUnits, favoriteIds, setIsCartOpen, setIsFavoritesOpen, setIsMobileCategoriesOpen } = useShop();

  return (
    <nav
      aria-label="Navegação rápida móvel"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-white shadow-[0_-4px_16px_rgba(23,25,29,0.08)] lg:hidden"
    >
      <div className="grid h-16 grid-cols-5">
        <button type="button" onClick={onGoHome} className="flex flex-col items-center justify-center gap-1 text-[#17191D] active:bg-[#F4F5F7]">
          <Home className="h-5 w-5" aria-hidden="true" />
          <span className="text-[10px] font-bold">Início</span>
        </button>
        <button type="button" onClick={() => setIsMobileCategoriesOpen(true)} className="flex flex-col items-center justify-center gap-1 text-[#17191D] active:bg-[#F4F5F7]">
          <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          <span className="text-[10px] font-bold">Categorias</span>
        </button>
        <button type="button" onClick={() => setIsFavoritesOpen(true)} className="relative flex flex-col items-center justify-center gap-1 text-[#17191D] active:bg-[#F4F5F7]">
          <Heart className="h-5 w-5" aria-hidden="true" />
          {favoriteIds.length > 0 && (
            <span className="absolute right-4 top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D9252A] px-1 text-[9px] font-extrabold text-white">
              {favoriteIds.length}
            </span>
          )}
          <span className="text-[10px] font-bold">Favoritos</span>
        </button>
        <button type="button" onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center justify-center gap-1 text-[#D9252A] active:bg-[#F4F5F7]">
          <span className="relative">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D9252A] px-1 text-[9px] font-extrabold text-white">
              {totalUnits}
            </span>
          </span>
          <span className="text-[10px] font-bold">Orçamento</span>
        </button>
        <a href={buildGeneralInquiryWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 bg-[#16A34A] text-white active:bg-[#15803D]">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="text-[10px] font-extrabold">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
