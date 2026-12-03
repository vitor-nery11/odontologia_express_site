import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, MapPin } from 'lucide-react';
import { OdontoLogo } from './OdontoLogo';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import Magnet from './reactbits/Magnet';

const NAV_LINKS = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Fluxo Digital', href: '#fluxo-digital' },
  { label: 'A Clínica', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Localização', href: '#agendamento' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border transition-all duration-300 ${
          scrolled
            ? 'border-[#DFD5BE] bg-[#FAF8F4]/92 px-4 py-2 shadow-[0_14px_38px_-14px_rgba(27,25,22,0.16)] backdrop-blur-xl sm:px-6'
            : 'border-[#E6DFCF]/90 bg-[#FAF8F4]/82 px-4 py-2.5 shadow-[0_10px_30px_-14px_rgba(27,25,22,0.1)] backdrop-blur-md sm:px-6'
        }`}
      >
        <a href="#inicio" aria-label="Odonto Express Itabuna - Início" className="focus:outline-none">
          <OdontoLogo compact />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A453D] transition-colors hover:text-[#96742B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#agendamento"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C564D] transition-colors hover:text-[#1B1916]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#B89342]" />
            Centro, Itabuna
          </a>

          <Magnet padding={45} magnetStrength={4} maxOffset={8}>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B1916] px-5 py-2 text-sm font-semibold text-[#FAF8F4] shadow-sm transition-all hover:bg-[#96742B]"
            >
              <PhoneCall className="h-4 w-4 text-[#D4B46A]" />
              Agendar Consulta
            </a>
          </Magnet>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white/90 text-[#1B1916] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Floating Rounded Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2.5 max-w-6xl rounded-3xl border border-[#E5DEC9] bg-[#FAF8F4]/96 px-6 py-5 shadow-[0_20px_45px_-15px_rgba(27,25,22,0.18)] backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#ECE6D8] pb-2.5 text-base font-medium text-[#1B1916]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B1916] px-5 py-3 text-sm font-semibold text-[#FAF8F4]"
            >
              <PhoneCall className="h-4 w-4 text-[#D4B46A]" />
              Agendar via WhatsApp · {CLINIC_INFO.phoneDisplay}
            </a>
            <p className="text-center text-xs text-[#5C564D]">{CLINIC_INFO.shortAddress}</p>
          </div>
        </div>
      )}
    </header>
  );
};
