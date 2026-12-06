import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, MessageCircle, RotateCcw, ShoppingCart, Sparkles, Wrench } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { buildGeneralInquiryWhatsAppUrl } from '../config/business';
import { Product } from '../types/product';

interface HeroProps {
  onSelectCategory: (id: string | null) => void;
  onOpenCatalog: () => void;
}

type GoalId = 'troca' | 'fluidos' | 'estetica' | 'pecas' | 'oficina';
type VehicleId = 'moto' | 'carro' | 'pesados';

const GOALS: { id: GoalId; label: string }[] = [
  { id: 'troca', label: 'Troca de óleo' },
  { id: 'fluidos', label: 'Fluidos e arrefecimento' },
  { id: 'estetica', label: 'Estética e limpeza' },
  { id: 'pecas', label: 'Peças e filtros' },
  { id: 'oficina', label: 'Oficina e equipamentos' },
];

const VEHICLES: { id: VehicleId; label: string; hint: string }[] = [
  { id: 'moto', label: 'Moto', hint: '4T e 2T' },
  { id: 'carro', label: 'Carro', hint: 'Leves e SUV' },
  { id: 'pesados', label: 'Linha pesada', hint: 'Caminhão e frota' },
];

const GOAL_CATEGORY: Record<Exclude<GoalId, 'troca'>, string> = {
  fluidos: 'sistema-de-arrefecimento',
  estetica: 'estetica-automotiva-e-limpeza',
  pecas: 'pecas-de-substituicao',
  oficina: 'ferramentas-e-equipamentos',
};

const VEHICLE_CATEGORY: Record<VehicleId, string> = {
  moto: 'oleos-para-motos',
  carro: 'oleos-para-carros',
  pesados: 'oleos-pesados-e-engrenagens',
};

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onOpenCatalog }) => {
  const { products, addToCart, setSelectedProduct } = useShop();
  const [goal, setGoal] = useState<GoalId | null>(null);
  const [vehicle, setVehicle] = useState<VehicleId | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categoryId = useMemo(() => {
    if (!goal) return null;
    if (goal === 'troca') return vehicle ? VEHICLE_CATEGORY[vehicle] : null;
    return GOAL_CATEGORY[goal];
  }, [goal, vehicle]);

  const recommendations = useMemo(() => {
    if (!categoryId) return [];
    return products
      .filter((p) => p.categoryId === categoryId)
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
      .slice(0, 3);
  }, [products, categoryId]);

  const needsVehicle = goal === 'troca';
  const ready = Boolean(categoryId);
  const step = !goal ? 1 : needsVehicle && !vehicle ? 2 : 3;
  const totalSteps = needsVehicle ? 3 : 2;
  const displayStep = needsVehicle ? step : ready ? 2 : 1;

  const reset = () => {
    setGoal(null);
    setVehicle(null);
  };

  const add = (p: Product) => {
    const v = p.variations[0];
    if (!v) return;
    addToCart(p, v, 1);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#17191D] text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        src="/videos/hero-desktop-1.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#17191D] via-[#17191D]/92 to-[#202C70]/55" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
          <h1 className="max-w-xl text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.2rem]">
            O óleo certo, sem dúvida.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Escolha o que precisa e a CEDEP mostra a recomendação técnica certa. Você confirma
            a disponibilidade e recebe o orçamento no WhatsApp — sem preço inventado, sem estoque
            fictício.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
              Atendimento técnico desde 1982
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
              10 marcas líderes
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={buildGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Falar com a equipe
            </a>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/25 px-5 text-sm font-bold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Signature: guided finder */}
        <div className="min-w-0 lg:col-span-6 lg:pl-4">
          <div className="v1-rise rounded-[14px] border border-white/15 bg-white p-5 text-[#17191D] shadow-2xl sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#17191D]">
                  <Sparkles className="h-5 w-5 text-[#D9252A]" aria-hidden="true" />
                  Monte sua troca
                </h2>
                <p className="mt-1 text-xs text-[#737780]">
                  {step === 1
                    ? 'O que você precisa hoje?'
                    : step === 2
                      ? 'Para qual veículo?'
                      : 'Recomendação pronta para o seu orçamento.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {goal && (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold text-[#737780] transition-colors hover:bg-[#F4F5F7] hover:text-[#17191D]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Recomeçar
                  </button>
                )}
                <span className="rounded-full bg-[#EEF1FA] px-2.5 py-1 font-mono text-[11px] font-bold text-[#202C70]">
                  {displayStep} / {totalSteps}
                </span>
              </div>
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setGoal(g.id);
                      setVehicle(null);
                    }}
                    className="flex min-h-[52px] min-w-0 items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-3 py-2.5 text-left text-xs font-bold text-[#17191D] transition-all hover:border-[#202C70]/50 hover:bg-white hover:text-[#202C70]"
                  >
                    {g.label}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setGoal(null);
                    setVehicle(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#737780] hover:text-[#17191D]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Trocar objetivo
                </button>
                <div className="grid gap-2">
                  {VEHICLES.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVehicle(v.id)}
                      className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-3.5 py-3 text-left transition-all hover:border-[#202C70]/50 hover:bg-white"
                    >
                      <span>
                        <span className="block text-sm font-extrabold text-[#17191D]">{v.label}</span>
                        <span className="block text-[11px] text-[#737780]">{v.hint}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#202C70]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && ready && (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (goal === 'troca') setVehicle(null);
                    else setGoal(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#737780] hover:text-[#17191D]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Ajustar escolha
                </button>

                {recommendations.length > 0 ? (
                  <ul className="divide-y divide-[#E5E7EB] overflow-hidden rounded-lg border border-[#E5E7EB]">
                    {recommendations.map((p) => (
                      <li key={p.id} className="flex items-center gap-3 bg-white px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(p)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <span className="block truncate text-xs font-extrabold text-[#17191D]">
                            {p.brand} — {p.name}
                          </span>
                          <span className="block truncate text-[11px] text-[#737780]">
                            {p.viscosities[0] || p.productType}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => add(p)}
                          className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-md px-2.5 text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
                            addedId === p.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#D9252A] text-white hover:bg-[#B81D22]'
                          }`}
                          aria-label={`Adicionar ${p.brand} ${p.name} ao orçamento`}
                        >
                          {addedId === p.id ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />}
                          {addedId === p.id ? 'Ok' : 'Add'}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#E5E7EB] p-4 text-center text-xs text-[#737780]">
                    Nenhum item cadastrado nesta categoria agora. A equipe confirma a disponibilidade no WhatsApp.
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(categoryId)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#202C70] text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#182157]"
                  >
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    Ver todos
                  </button>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl(`recomendação: ${GOALS.find((g) => g.id === goal)?.label}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Tirar dúvida
                  </a>
                </div>
              </div>
            )}

            <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[11px] leading-relaxed text-[#737780]">
              A recomendação é um ponto de partida técnico. A equipe confirma a especificação
              exata do seu veículo antes de fechar o orçamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
