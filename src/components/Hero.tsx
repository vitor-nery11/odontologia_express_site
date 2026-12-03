import React from 'react';
import { ArrowRight, CalendarCheck, Star, MapPin, Award } from 'lucide-react';
import SplitText from './reactbits/SplitText';
import ShinyText from './reactbits/ShinyText';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import AnimatedContent from './reactbits/AnimatedContent';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-38 lg:pb-24"
    >
      {/* Subtle coastal & clinical blue accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[540px] w-[52%] bg-clinic-lines opacity-75 [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#3B82F6]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#CBD7E6] bg-white/90 px-4 py-1.5 shadow-xs backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#1B56A8]" />
              <ShinyText
                text="Há 17 anos Transformando Sorrisos e Vidas na Bahia"
                color="#0D2448"
                shineColor="#3B82F6"
                speed={3.2}
                className="text-xs font-semibold tracking-wide sm:text-[13px]"
              />
            </div>

            <div className="mt-6">
              <SplitText
                text="Resultados que elevam sua autoestima com cuidado exemplar."
                tag="h1"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={55}
                duration={0.95}
                textAlign="left"
                className="font-display text-[2.65rem] leading-[1.06] font-semibold tracking-[-0.015em] text-[#0D2448] sm:text-5xl lg:text-[3.5rem]"
              />
            </div>

            <AnimatedContent distance={22} duration={0.75} delay={0.25} trigger="mount">
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5568] sm:text-lg">
                Na <strong className="font-semibold text-[#0D2448]">Odontoface Ilhéus</strong>,
                você encontra implantes dentários, prótese protocolo, dentaduras, pontes e
                clareamento dental em um ambiente acolhedor, completo da recepção aos exames.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnet padding={55} magnetStrength={4.5} maxOffset={8}>
                  <StarBorder
                    as="a"
                    href={buildWhatsAppUrl(
                      'Olá, vim pelo Google/Site da Odontoface Ilhéus! Gostaria de agendar uma avaliação.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    backgroundColor="#0D2448"
                    textColor="#FFFFFF"
                    borderColor="rgba(96, 165, 250, 0.4)"
                    color="#93C5FD"
                    trailColor="#3B82F6"
                    radius={999}
                    duration={3.8}
                    sparkle
                    className="px-7 py-3.5 text-sm font-semibold tracking-wide shadow-[0_14px_30px_-10px_rgba(13,36,72,0.45)] transition-transform hover:scale-[1.01]"
                  >
                    <CalendarCheck className="h-4 w-4 text-[#93C5FD]" />
                    Agendar pelo WhatsApp
                  </StarBorder>
                </Magnet>

                <a
                  href="#tratamentos"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD7E6] bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#0D2448] transition-all hover:border-[#1B56A8] hover:bg-white"
                >
                  Ver Serviços
                  <ArrowRight className="h-4 w-4 text-[#1B56A8]" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DCE4EE] pt-6 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-[#EAB308]" aria-label="Nota 4,7 no Google">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#0D2448]">4,7</span>
                  <span className="text-[#4A5568]">
                    ({CLINIC_INFO.googleReviewsCount} avaliações no Google)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[#4A5568]">
                  <Award className="h-4 w-4 text-[#1B56A8]" />
                  <span>Estética · Implante · Prótese</span>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Right visual composition */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={32} duration={0.85} delay={0.18} trigger="mount">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative overflow-hidden rounded-[2rem] border border-[#DCE4EE] bg-[#EEF3F8] shadow-[0_28px_60px_-24px_rgba(13,36,72,0.22)]">
                  <img
                    src="/images/odontoface-clinic.jpg"
                    alt="Recepção ampla e iluminada da Odontoface Ilhéus na Boa Vista"
                    className="aspect-[16/11] w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D2448]/55 via-transparent to-transparent"
                  />

                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl border border-white/25 bg-[#0D2448]/80 px-4 py-2.5 text-white backdrop-blur-md">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#93C5FD]">
                        <MapPin className="h-3.5 w-3.5" />
                        Boa Vista · Ilhéus, BA
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">Av. Canavieiras, 221</p>
                    </div>

                    <div className="rounded-2xl border border-white/40 bg-white/95 px-4 py-2.5 text-[#0D2448] shadow-md backdrop-blur-md">
                      <p className="text-[11px] font-semibold tracking-wider text-[#1B56A8] uppercase">
                        Implantes em um só lugar
                      </p>
                      <p className="mt-0.5 text-xs font-semibold sm:text-sm">
                        Da recepção aos exames clínicos
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating mini preview card */}
                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#DCE4EE] bg-white/95 p-4 shadow-sm backdrop-blur-sm sm:relative sm:z-10 sm:mx-4 sm:-mt-6">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/odontoface-consultation.jpg"
                      alt="Atendimento odontológico integrado com diagnóstico na Odontoface Ilhéus"
                      className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#DCE4EE]"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#1B56A8] uppercase">
                        Horário de Atendimento
                      </p>
                      <p className="text-sm font-semibold text-[#0D2448]">
                        Fecha às 12h · Reabre às 14h · Agende sua visita
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLINIC_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden shrink-0 rounded-full border border-[#CBD7E6] px-3.5 py-1.5 text-xs font-semibold text-[#0D2448] transition-colors hover:border-[#1B56A8] hover:text-[#1B56A8] sm:inline-flex"
                  >
                    Ver rotas
                  </a>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
};
