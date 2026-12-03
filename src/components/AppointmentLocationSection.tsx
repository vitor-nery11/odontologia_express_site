import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

const INTEREST_OPTIONS = [
  'Implantes Dentários',
  'Prótese Protocolo / Dentaduras e Pontes',
  'Clareamento Dental',
  'Estética & Facetas',
  'Avaliação e Exames Clínicos',
];

const PERIOD_OPTIONS = ['Manhã (até 12h)', 'Tarde (a partir das 14h)', 'Qualquer horário'];

export const AppointmentLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [period, setPeriod] = useState(PERIOD_OPTIONS[0]);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const greeting = cleanName ? `Olá! Meu nome é ${cleanName}. ` : 'Olá! ';
    const msg = `${greeting}Vim pelo site da Odontoface Ilhéus e gostaria de agendar / tirar dúvidas sobre: ${interest}. Preferência de turno: ${period}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="agendamento" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#1B56A8] uppercase">
            Agendamento & Localização
          </span>
          <BlurText
            text="Visite a Odontoface na Boa Vista, em Ilhéus"
            animateBy="words"
            direction="bottom"
            delay={65}
            className="mt-2 justify-center font-display text-3xl leading-tight font-semibold text-[#0D2448] sm:text-4xl lg:text-[2.75rem]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            Selecione o serviço desejado e envie sua mensagem diretamente para o WhatsApp oficial
            da clínica.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Quick Appointment Concierge Form */}
          <AnimatedContent distance={24} duration={0.7} className="lg:col-span-5">
            <form
              onSubmit={handleScheduleSubmit}
              className="flex h-full flex-col justify-between rounded-[2rem] border border-[#DCE4EE] bg-white p-7 shadow-[0_20px_50px_-24px_rgba(13,36,72,0.12)] sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0D2448]">
                  Agende sua Avaliação
                </h3>
                <p className="mt-1.5 text-sm text-[#4A5568]">
                  Atendimento direto via WhatsApp · {CLINIC_INFO.phoneDisplay}
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                    >
                      Seu nome (opcional)
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Ana Paula"
                      className="mt-2 w-full rounded-xl border border-[#CBD7E6] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0D2448] placeholder-[#94A3B8] transition-colors focus:border-[#1B56A8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#334155] uppercase">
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
                                ? 'border-[#0D2448] bg-[#0D2448] text-white'
                                : 'border-[#CBD7E6] bg-[#F8FAFC] text-[#334155] hover:border-[#1B56A8]'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 text-[#93C5FD]" />}
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#334155] uppercase">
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
                                ? 'border-[#1B56A8] bg-[#EFF5FC] text-[#0D2448]'
                                : 'border-[#DCE4EE] bg-white text-[#4A5568] hover:border-[#93C5FD]'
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
                    backgroundColor="#0D2448"
                    textColor="#FFFFFF"
                    borderColor="rgba(147, 197, 253, 0.4)"
                    color="#93C5FD"
                    trailColor="#3B82F6"
                    radius={999}
                    duration={4}
                    className="w-full justify-center py-3.5 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#93C5FD]" />
                    Solicitar Horário pelo WhatsApp
                  </StarBorder>
                </Magnet>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#4A5568]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1B56A8]" />
                    Implantes e Próteses
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-[#1B56A8]" />
                    Estética e Clareamento
                  </span>
                </div>
              </div>
            </form>
          </AnimatedContent>

          {/* Right: Clinic Details + Map */}
          <AnimatedContent distance={24} duration={0.7} delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#DCE4EE] bg-white shadow-[0_20px_50px_-24px_rgba(13,36,72,0.12)]">
              <div className="grid gap-6 p-7 sm:grid-cols-2 sm:p-8">
                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FC] text-[#1B56A8]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#1B56A8] uppercase">
                        Endereço
                      </p>
                      <p className="mt-1 text-sm leading-relaxed font-medium text-[#0D2448]">
                        {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FC] text-[#1B56A8]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#1B56A8] uppercase">
                        Telefone / WhatsApp
                      </p>
                      <a
                        href={`tel:+${CLINIC_INFO.phoneE164}`}
                        className="mt-1 inline-block text-sm font-semibold text-[#0D2448] hover:text-[#1B56A8]"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FC] text-[#1B56A8]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#1B56A8] uppercase">
                        Horário de Funcionamento
                      </p>
                      <div className="mt-1.5 space-y-1.5 text-sm text-[#0D2448]">
                        {CLINIC_INFO.hours.map((h) => (
                          <p key={h.days}>
                            <span className="font-semibold">{h.days}:</span>{' '}
                            <span className="text-[#4A5568]">{h.time}</span>
                          </p>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-[#64748B]">{CLINIC_INFO.hoursNote}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <a
                      href={CLINIC_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#CBD7E6] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0D2448] transition-colors hover:border-[#1B56A8] hover:bg-white"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#1B56A8]" />
                      Traçar rota no Google Maps
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="relative h-64 w-full border-t border-[#DCE4EE] bg-[#EEF3F8] sm:h-72">
                <iframe
                  title="Mapa de localização da Odontoface Ilhéus"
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
