import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { OdontoLogo, InstagramIcon } from './OdontoLogo';
import Magnet from './reactbits/Magnet';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="border-t border-[#2E2A24] bg-[#1B1916] pt-14 pb-10 text-[#EAE4D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <OdontoLogo darkText={false} />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#BFB7A8]">
                {CLINIC_INFO.tagline}. Lentes dentais, próteses em tempo recorde e implantes com
                planejamento 3D no Centro de Itabuna, Bahia.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Odonto Express Itabuna"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#D4B46A] hover:text-[#D4B46A]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4B46A]" />
                  {CLINIC_INFO.instagramHandle}
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-sans text-xs font-bold tracking-[0.18em] text-[#D4B46A] uppercase">
                Navegação
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BC]">
                <li>
                  <a href="#tratamentos" className="transition-colors hover:text-[#D4B46A]">
                    Tratamentos
                  </a>
                </li>
                <li>
                  <a href="#fluxo-digital" className="transition-colors hover:text-[#D4B46A]">
                    Fluxo Digital Chairside
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="transition-colors hover:text-[#D4B46A]">
                    A Clínica e Equipe
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="transition-colors hover:text-[#D4B46A]">
                    Avaliações no Google
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="transition-colors hover:text-[#D4B46A]">
                    Agendar Avaliação
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-sans text-xs font-bold tracking-[0.18em] text-[#D4B46A] uppercase">
                Contato Direto
              </h4>
              <div className="mt-4 space-y-3 text-sm text-[#CFC8BC]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46A]" />
                  <span>{CLINIC_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#D4B46A]" />
                  <a
                    href={`tel:+${CLINIC_INFO.phoneE164}`}
                    className="transition-colors hover:text-white"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="pt-1 text-xs text-[#9E9587]">
                  Seg–Qui: 08h às 12h · 14h às 18h | Sex: 08h às 18h
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9E9587] sm:flex-row">
            <p>© {new Date().getFullYear()} Odonto Express Itabuna · Todos os direitos reservados.</p>
            <p>Odontologia Digital · Centro, Itabuna – BA</p>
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
            aria-label="Conversar no WhatsApp da Odonto Express Itabuna"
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
