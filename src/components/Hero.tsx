import React from 'react';
import { ArrowRight, CalendarCheck, Star, MapPin, ScanLine } from 'lucide-react';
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
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[540px] w-[52%] bg-clinic-lines opacity-75 [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#C81E1E]/8 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F1D4D4] bg-white/90 px-4 py-1.5 shadow-xs backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#C81E1E]" />
              <ShinyText
                text="1ª Clínica com Radiografia Panorâmica em Ipixuna"
                color="#991B1B"
                shineColor="#EF4444"
                speed={3.2}
                className="text-xs font-semibold tracking-wide sm:text-[13px]"
              />
            </div>

            <div className="mt-6">
              <SplitText
                text="Sorrisos saudáveis começam aqui, com atenção única em Ipixuna."
                tag="h1"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={55}
                duration={0.95}
                textAlign="left"
                className="font-display text-[2.65rem] leading-[1.06] font-semibold tracking-[-0.015em] text-[#18181B] sm:text-5xl lg:text-[3.5rem]"
              />
            </div>

            <AnimatedContent distance={22} duration={0.75} delay={0.25} trigger="mount">
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
                Na <strong className="font-semibold text-[#18181B]">OralDents Ipixuna</strong>, cada
                paciente é único. Oferecemos odontologia completa para toda a família, com
                radiografia panorâmica na própria clínica e flexibilidade de horários até às 18h.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnet padding={55} magnetStrength={4.5} maxOffset={8}>
                  <StarBorder
                    as="a"
                    href={buildWhatsAppUrl(
                      'Olá! Gostaria de agendar uma consulta de avaliação na OralDents Ipixuna.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    backgroundColor="#C81E1E"
                    textColor="#FFFFFF"
                    borderColor="rgba(255, 255, 255, 0.35)"
                    color="#FFFFFF"
                    trailColor="#FCA5A5"
                    radius={999}
                    duration={3.8}
                    sparkle
                    className="px-7 py-3.5 text-sm font-semibold tracking-wide shadow-[0_14px_30px_-10px_rgba(200,30,30,0.45)] transition-transform hover:scale-[1.01]"
                  >
                    <CalendarCheck className="h-4 w-4 text-white" />
                    Agendar Avaliação
                  </StarBorder>
                </Magnet>

                <a
                  href="#tratamentos"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E4D5D5] bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#18181B] transition-all hover:border-[#C81E1E] hover:bg-white"
                >
                  Conhecer Serviços
                  <ArrowRight className="h-4 w-4 text-[#C81E1E]" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#EBDCDC] pt-6 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-[#EAB308]" aria-label="Nota 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#18181B]">5,0</span>
                  <span className="text-[#52525B]">
                    ({CLINIC_INFO.googleReviewsCount} avaliações no Google)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[#52525B]">
                  <ScanLine className="h-4 w-4 text-[#C81E1E]" />
                  <span>Radiografia Panorâmica no Local</span>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Right visual composition */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={32} duration={0.85} delay={0.18} trigger="mount">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative overflow-hidden rounded-[2rem] border border-[#EBDCDC] bg-[#F6EFEF] shadow-[0_28px_60px_-24px_rgba(24,24,27,0.2)]">
                  <img
                    src="/images/oraldents-clinic.jpg"
                    alt="Recepção acolhedora da OralDents Centro Odontológico em Ipixuna do Pará"
                    className="aspect-[16/11] w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18181B]/50 via-transparent to-transparent"
                  />

                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl border border-white/25 bg-[#18181B]/80 px-4 py-2.5 text-white backdrop-blur-md">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#FCA5A5]">
                        <MapPin className="h-3.5 w-3.5" />
                        Centro · Ipixuna do Pará, PA
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">
                        Tv. Padre José de Anchieta, s/n
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/40 bg-white/95 px-4 py-2.5 text-[#18181B] shadow-md backdrop-blur-md">
                      <p className="text-[11px] font-semibold tracking-wider text-[#C81E1E] uppercase">
                        Referência Local
                      </p>
                      <p className="mt-0.5 text-xs font-semibold sm:text-sm">
                        Esquina com o Banco do Brasil
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating mini preview card */}
                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#EBDCDC] bg-white/95 p-4 shadow-sm backdrop-blur-sm sm:relative sm:z-10 sm:mx-4 sm:-mt-6">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/oraldents-panoramic.jpg"
                      alt="Sala de Radiografia Panorâmica digital da OralDents Ipixuna"
                      className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#EBDCDC]"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#C81E1E] uppercase">
                        Flexibilidade & Disponibilidade
                      </p>
                      <p className="text-sm font-semibold text-[#18181B]">
                        Atendimento aberto até às 18:00 · Agende pelo WhatsApp
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLINIC_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden shrink-0 rounded-full border border-[#E4D5D5] px-3.5 py-1.5 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#C81E1E] hover:text-[#C81E1E] sm:inline-flex"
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
