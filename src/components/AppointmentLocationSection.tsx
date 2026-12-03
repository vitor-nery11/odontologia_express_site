import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  Check,
  CreditCard,
  Accessibility,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

const INTEREST_OPTIONS = [
  'Avaliação Digital Completa',
  'Lentes Dentais / Estética',
  'Próteses em Tempo Recorde',
  'Implantes / Cirurgia Guiada',
  'Atendimento com Sedação Consciente',
];

const PERIOD_OPTIONS = ['Manhã (08h–12h)', 'Tarde (14h–18h)', 'Qualquer horário'];

export const AppointmentLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [period, setPeriod] = useState(PERIOD_OPTIONS[0]);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const greeting = cleanName ? `Olá! Meu nome é ${cleanName}. ` : 'Olá! ';
    const msg = `${greeting}Gostaria de agendar uma consulta na Odonto Express Itabuna para: ${interest}. Preferência de horário: ${period}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="agendamento" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#96742B] uppercase">
            Agendamento & Localização
          </span>
          <BlurText
            text="Estamos no coração de Itabuna esperando por você"
            animateBy="words"
            direction="bottom"
            delay={65}
            className="mt-2 justify-center font-display text-3xl leading-tight font-semibold text-[#1B1916] sm:text-4xl lg:text-[2.75rem]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#5C564D] sm:text-base">
            Escolha o procedimento desejado e envie sua solicitação diretamente para o nosso
            WhatsApp oficial.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Quick Appointment Concierge Form */}
          <AnimatedContent distance={24} duration={0.7} className="lg:col-span-5">
            <form
              onSubmit={handleScheduleSubmit}
              className="flex h-full flex-col justify-between rounded-[2rem] border border-[#E6DFCF] bg-white p-7 shadow-[0_20px_50px_-24px_rgba(27,25,22,0.12)] sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1B1916]">
                  Agende sua Avaliação
                </h3>
                <p className="mt-1.5 text-sm text-[#5C564D]">
                  Atendimento ágil via WhatsApp · {CLINIC_INFO.phoneDisplay}
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold tracking-wide text-[#4A453D] uppercase"
                    >
                      Seu nome (opcional)
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Maria Clara"
                      className="mt-2 w-full rounded-xl border border-[#E2D9C5] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B1916] placeholder-[#9B9387] transition-colors focus:border-[#B89342] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#4A453D] uppercase">
                      Qual tratamento você procura?
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {INTEREST_OPTIONS.map((option) => {
                        const selected = interest === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setInterest(option)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                              selected
                                ? 'border-[#1B1916] bg-[#1B1916] text-[#FAF8F4]'
                                : 'border-[#E2D9C5] bg-[#FAF8F4] text-[#4A453D] hover:border-[#B89342]'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 text-[#D4B46A]" />}
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#4A453D] uppercase">
                      Preferência de turno
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {PERIOD_OPTIONS.map((opt) => {
                        const selected = period === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setPeriod(opt)}
                            className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all ${
                              selected
                                ? 'border-[#B89342] bg-[#FAF5E8] text-[#7E6123]'
                                : 'border-[#E5DEC9] bg-white text-[#5C564D] hover:border-[#D4B46A]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Magnet padding={40} magnetStrength={4} maxOffset={6} wrapperClassName="w-full" innerClassName="w-full">
                  <StarBorder
                    type="submit"
                    backgroundColor="#1B1916"
                    textColor="#FAF8F4"
                    borderColor="rgba(212, 180, 106, 0.4)"
                    color="#E5C675"
                    trailColor="#B89342"
                    radius={999}
                    duration={4}
                    className="w-full justify-center py-3.5 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4B46A]" />
                    Solicitar Horário pelo WhatsApp
                  </StarBorder>
                </Magnet>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#6B6459]">
                  <span className="inline-flex items-center gap-1">
                    <CreditCard className="h-3.5 w-3.5 text-[#96742B]" />
                    Crédito, Débito e NFC
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Accessibility className="h-3.5 w-3.5 text-[#96742B]" />
                    Banheiro acessível
                  </span>
                </div>
              </div>
            </form>
          </AnimatedContent>

          {/* Right: Clinic Details + Map */}
          <AnimatedContent distance={24} duration={0.7} delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#E6DFCF] bg-white shadow-[0_20px_50px_-24px_rgba(27,25,22,0.12)]">
              <div className="grid gap-6 p-7 sm:grid-cols-2 sm:p-8">
                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EC] text-[#96742B]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#96742B] uppercase">
                        Endereço
                      </p>
                      <p className="mt-1 text-sm leading-relaxed font-medium text-[#1B1916]">
                        {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EC] text-[#96742B]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#96742B] uppercase">
                        Telefone / WhatsApp
                      </p>
                      <a
                        href={`tel:+${CLINIC_INFO.phoneE164}`}
                        className="mt-1 inline-block text-sm font-semibold text-[#1B1916] hover:text-[#96742B]"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EC] text-[#96742B]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#96742B] uppercase">
                        Horário de Funcionamento
                      </p>
                      <div className="mt-1.5 space-y-1.5 text-sm text-[#1B1916]">
                        {CLINIC_INFO.hours.map((h) => (
                          <p key={h.days}>
                            <span className="font-semibold">{h.days}:</span>{' '}
                            <span className="text-[#5C564D]">{h.time}</span>
                          </p>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-[#787166]">{CLINIC_INFO.hoursNote}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <a
                      href={CLINIC_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DFD5BE] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#1B1916] transition-colors hover:border-[#B89342] hover:bg-white"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#96742B]" />
                      Traçar rota no Google Maps
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="relative h-64 w-full border-t border-[#E6DFCF] bg-[#EFE9DC] sm:h-72">
                <iframe
                  title="Mapa de localização da Odonto Express Itabuna"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[15%] contrast-[1.02]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
