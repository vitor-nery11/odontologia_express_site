import React from 'react';
import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { OdontoLogo, InstagramIcon } from './OdontoLogo';
import Magnet from './reactbits/Magnet';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="border-t border-[#27272A] bg-[#18181B] pt-14 pb-10 text-[#E4E4E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <OdontoLogo darkText={false} />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D4D4D8]">
                {CLINIC_INFO.tagline}. Primeira clínica a implantar Radiografia Panorâmica em
                Ipixuna do Pará – PA.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram OralDents Ipixuna"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#FCA5A5] hover:text-[#FCA5A5]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#FCA5A5]" />
                  {CLINIC_INFO.instagramHandle}
                </a>
                <a
                  href={CLINIC_INFO.bioSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#FCA5A5] hover:text-[#FCA5A5]"
                >
                  Serviços & Links
                  <ExternalLink className="h-3.5 w-3.5 text-[#FCA5A5]" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-sans text-xs font-bold tracking-[0.18em] text-[#FCA5A5] uppercase">
                Navegação
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
                <li>
                  <a href="#tratamentos" className="transition-colors hover:text-white">
                    Serviços & Especialidades
                  </a>
                </li>
                <li>
                  <a href="#fluxo-digital" className="transition-colors hover:text-white">
                    Radiografia Panorâmica
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="transition-colors hover:text-white">
                    Sobre a OralDents
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="transition-colors hover:text-white">
                    Avaliações no Google
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="transition-colors hover:text-white">
                    Agendamento & Mapa
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-sans text-xs font-bold tracking-[0.18em] text-[#FCA5A5] uppercase">
                Contato Direto
              </h4>
              <div className="mt-4 space-y-3 text-sm text-[#D4D4D8]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]" />
                  <span>
                    {CLINIC_INFO.address} ({CLINIC_INFO.addressReference})
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                  <a
                    href={`tel:+${CLINIC_INFO.phoneE164}`}
                    className="transition-colors hover:text-white"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="pt-1 text-xs text-[#A1A1AA]">
                  Atendimento aberto até às 18:00 · Flexibilidade e disponibilidade
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
            <p>© {new Date().getFullYear()} OralDents · Centro Odontológico em Ipixuna do Pará.</p>
            <p>Tv. Padre José de Anchieta, s/n · Centro, Ipixuna do Pará – PA</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge */}
      <div className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7">
        <Magnet padding={50} magnetStrength={4} maxOffset={8}>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar no WhatsApp da OralDents Ipixuna"
            className="group flex items-center gap-2.5 rounded-full border border-white/20 bg-[#1E8E5A] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(30,142,90,0.6)] transition-all hover:bg-[#18764A]"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">Agendar pelo WhatsApp</span>
          </a>
        </Magnet>
      </div>
    </>
  );
};
