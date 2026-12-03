import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  Check,
  ScanLine,
  HeartHandshake,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

const INTEREST_OPTIONS = [
  'Consulta de Avaliação',
  'Radiografia Panorâmica',
  'Manutenção / Ortodontia',
  'Implantes ou Próteses',
  'Estética & Clareamento',
  'Clínica Geral / Família',
];

const PERIOD_OPTIONS = ['Manhã', 'Tarde (até 18h)', 'Horário flexível'];

export const AppointmentLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [period, setPeriod] = useState(PERIOD_OPTIONS[0]);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const greeting = cleanName ? `Olá! Meu nome é ${cleanName}. ` : 'Olá! ';
    const msg = `${greeting}Vim pelo site da OralDents Ipixuna e gostaria de agendar: ${interest}. Preferência de horário: ${period}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="agendamento" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#C81E1E] uppercase">
            Agendamento & Localização
          </span>
          <BlurText
            text="Venha fazer sua avaliação no Centro de Ipixuna do Pará"
            animateBy="words"
            direction="bottom"
            delay={65}
            className="mt-2 justify-center font-display text-3xl leading-tight font-semibold text-[#18181B] sm:text-4xl lg:text-[2.75rem]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Escolha o atendimento que você precisa e fale direto com nossa equipe pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Quick Appointment Concierge Form */}
          <AnimatedContent distance={24} duration={0.7} className="lg:col-span-5">
            <form
              onSubmit={handleScheduleSubmit}
              className="flex h-full flex-col justify-between rounded-[2rem] border border-[#EBDCDC] bg-white p-7 shadow-[0_20px_50px_-24px_rgba(24,24,27,0.12)] sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#18181B]">
                  Agende sua Consulta
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  Atendimento via WhatsApp · {CLINIC_INFO.phoneDisplay}
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold tracking-wide text-[#3F3F46] uppercase"
                    >
                      Seu nome (opcional)
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Lucas Ferreira"
                      className="mt-2 w-full rounded-xl border border-[#E4D5D5] bg-[#FCF9F7] px-4 py-3 text-sm text-[#18181B] placeholder-[#A1A1AA] transition-colors focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#3F3F46] uppercase">
                      O que você procura?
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
                                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                : 'border-[#E4D5D5] bg-[#FCF9F7] text-[#3F3F46] hover:border-[#C81E1E]'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 text-white" />}
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#3F3F46] uppercase">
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
                                ? 'border-[#C81E1E] bg-[#FEF2F2] text-[#991B1B]'
                                : 'border-[#EBDCDC] bg-white text-[#52525B] hover:border-[#FCA5A5]'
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
                <Magnet
                  padding={40}
                  magnetStrength={4}
                  maxOffset={6}
                  wrapperClassName="w-full"
                  innerClassName="w-full"
                >
                  <StarBorder
                    type="submit"
                    backgroundColor="#C81E1E"
                    textColor="#FFFFFF"
                    borderColor="rgba(255, 255, 255, 0.35)"
                    color="#FFFFFF"
                    trailColor="#FCA5A5"
                    radius={999}
                    duration={4}
                    className="w-full justify-center py-3.5 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-white" />
                    Solicitar Horário pelo WhatsApp
                  </StarBorder>
                </Magnet>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#52525B]">
                  <span className="inline-flex items-center gap-1">
                    <ScanLine className="h-3.5 w-3.5 text-[#C81E1E]" />
                    Panorâmica no local
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#C81E1E]" />
                    Horários flexíveis
                  </span>
                </div>
              </div>
            </form>
          </AnimatedContent>

          {/* Right: Clinic Details + Map */}
          <AnimatedContent distance={24} duration={0.7} delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#EBDCDC] bg-white shadow-[0_20px_50px_-24px_rgba(24,24,27,0.12)]">
              <div className="grid gap-6 p-7 sm:grid-cols-2 sm:p-8">
                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#C81E1E] uppercase">
                        Endereço
                      </p>
                      <p className="mt-1 text-sm leading-relaxed font-medium text-[#18181B]">
                        {CLINIC_INFO.address}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#52525B]">
                        {CLINIC_INFO.addressReference}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#C81E1E] uppercase">
                        Telefone / WhatsApp
                      </p>
                      <a
                        href={`tel:+${CLINIC_INFO.phoneE164}`}
                        className="mt-1 inline-block text-sm font-semibold text-[#18181B] hover:text-[#C81E1E]"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#C81E1E] uppercase">
                        Horário de Funcionamento
                      </p>
                      <div className="mt-1.5 space-y-1.5 text-sm text-[#18181B]">
                        {CLINIC_INFO.hours.map((h) => (
                          <p key={h.days}>
                            <span className="font-semibold">{h.days}:</span>{' '}
                            <span className="text-[#52525B]">{h.time}</span>
                          </p>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-[#71717A]">{CLINIC_INFO.hoursNote}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <a
                      href={CLINIC_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#E4D5D5] bg-[#FCF9F7] px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#C81E1E] hover:bg-white"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#C81E1E]" />
                      Traçar rota no Google Maps
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="relative h-64 w-full border-t border-[#EBDCDC] bg-[#F6EFEF] sm:h-72">
                <iframe
                  title="Mapa de localização da OralDents Ipixuna do Pará"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 contrast-[1.02]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
