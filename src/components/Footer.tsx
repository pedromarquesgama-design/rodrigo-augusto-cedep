import React from 'react';
import {
  Phone,
  ShieldCheck,
  Award,
  ClipboardCheck,
  Headphones,
  ArrowUpRight,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildGeneralInquiryWhatsAppUrl } from '../config/business';

export const TrustStrip: React.FC = () => (
  <section className="bg-[#17191D] text-white">
    <div className="border-y border-white/10 bg-[#202C70]/35">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 text-sky-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Atendimento Especializado
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Suporte técnico para indicação correta por aplicação.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Diversidade de Marcas
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Líderes do setor de lubrificantes, filtros e manutenção.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 text-red-400 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Solicitação de Orçamento Simplificada
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Monte sua lista online e consulte disponibilidade na hora.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Suporte via WhatsApp
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Atendimento direto para clientes, frotas e oficinas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Footer: React.FC = () => {
  return (
    <footer id="rodape-contato" className="bg-[#17191D] text-white border-t border-white/10">
      {/* Main Footer Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Brand & Identification */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center bg-white p-2.5 rounded-xl shadow-md">
              <img
                src="/images/cedep-logo-header.png?v=2"
                alt="CEDEP Lubrificantes — Desde 1982"
                className="h-14 w-auto object-contain"
              />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-white">
                Rodrigo Augusto - Distribuidor Autorizado
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xl">
                Plataforma comercial e catálogo completo de óleos lubrificantes para motos, carros
                e linha pesada, fluidos de transmissão e hidráulicos, graxas, aditivos, arrefecimento,
                estética automotiva, colas, filtros e equipamentos para oficina.
              </p>
            </div>
          </div>

          {/* Column 2: Contact Information */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
              Canal de Atendimento
            </h3>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-white block">WhatsApp / Telefone Comercial:</span>
                  <a
                    href={buildGeneralInquiryWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {BUSINESS_CONFIG.whatsappDisplayPlaceholder}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">{BUSINESS_CONFIG.commercialName}</strong> ({BUSINESS_CONFIG.historicalTagline}). Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5 text-center sm:text-right">
            <span>Desenvolvido por</span>
            <a
              href="https://www.portocom.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white hover:text-sky-400 transition-colors inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30 hover:decoration-sky-400"
            >
              Portocom
              <ArrowUpRight className="w-3 h-3 text-sky-400" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

