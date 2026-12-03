import React from 'react';
import { ArrowRight, CalendarCheck, Star, MapPin, ShieldCheck } from 'lucide-react';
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
      {/* Warm architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[540px] w-[52%] bg-ripado opacity-65 [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#D4B46A]/15 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E2D6BA] bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#B89342]" />
              <ShinyText
                text="Odontologia Digital · Fluxo Chairside em Itabuna"
                color="#7E6123"
                shineColor="#E7C878"
                speed={3.2}
                className="text-xs font-semibold tracking-wide sm:text-[13px]"
              />
            </div>

            <div className="mt-6">
              <SplitText
                text="Seu sorriso transformado com precisão digital e acolhimento."
                tag="h1"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={55}
                duration={0.95}
                textAlign="left"
                className="font-display text-[2.65rem] leading-[1.06] font-semibold tracking-[-0.015em] text-[#1B1916] sm:text-5xl lg:text-[3.55rem]"
              />
            </div>

            <AnimatedContent distance={22} duration={0.75} delay={0.25} trigger="mount">
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C564D] sm:text-lg">
                Especialistas em lentes dentais, próteses em tempo recorde e implantes com
                planejamento 3D no Centro de Itabuna. Tecnologia de ponta para cuidar de você
                com conforto, agilidade e naturalidade.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnet padding={55} magnetStrength={4.5} maxOffset={8}>
                  <StarBorder
                    as="a"
                    href={buildWhatsAppUrl(
                      'Olá! Vim pelo site e gostaria de agendar uma avaliação na Odonto Express Itabuna.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    backgroundColor="#1B1916"
                    textColor="#FAF8F4"
                    borderColor="rgba(212, 180, 106, 0.38)"
                    color="#E5C675"
                    trailColor="#B89342"
                    radius={999}
                    duration={3.8}
                    sparkle
                    className="px-7 py-3.5 text-sm font-semibold tracking-wide shadow-[0_14px_30px_-10px_rgba(27,25,22,0.45)] transition-transform hover:scale-[1.01]"
                  >
                    <CalendarCheck className="h-4 w-4 text-[#D4B46A]" />
                    Agendar Avaliação
                  </StarBorder>
                </Magnet>

                <a
                  href="#tratamentos"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDD3BC] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#1B1916] transition-all hover:border-[#B89342] hover:bg-white"
                >
                  Conhecer Tratamentos
                  <ArrowRight className="h-4 w-4 text-[#96742B]" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E6DFCF] pt-6 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-[#D49B27]" aria-label="Nota 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#1B1916]">5,0</span>
                  <span className="text-[#5C564D]">({CLINIC_INFO.googleReviewsCount} avaliações no Google)</span>
                </div>

                <div className="flex items-center gap-1.5 text-[#5C564D]">
                  <ShieldCheck className="h-4 w-4 text-[#1F6E5C]" />
                  <span>Opção de Sedação Consciente</span>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Right visual composition */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={32} duration={0.85} delay={0.18} trigger="mount">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                {/* Main reception architectural photo */}
                <div className="relative overflow-hidden rounded-[2rem] border border-[#E5DEC9] bg-[#EFE9DC] shadow-[0_28px_60px_-24px_rgba(27,25,22,0.22)]">
                  <img
                    src="/images/clinic-hero.jpg"
                    alt="Recepção acolhedora com painel ripado em madeira da Odonto Express Itabuna"
                    className="aspect-[16/11] w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1916]/45 via-transparent to-transparent"
                  />

                  {/* Subtle caption inside photo */}
                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl border border-white/25 bg-[#1B1916]/75 px-4 py-2.5 text-[#FAF8F4] backdrop-blur-md">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#D4B46A]">
                        <MapPin className="h-3.5 w-3.5" />
                        Centro de Itabuna, BA
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">R. Alm. Barroso, 96</p>
                    </div>

                    <div className="rounded-2xl border border-white/30 bg-[#FAF8F4]/92 px-4 py-2.5 text-[#1B1916] shadow-md backdrop-blur-md">
                      <p className="text-[11px] font-semibold tracking-wider text-[#96742B] uppercase">
                        Fluxo Chairside
                      </p>
                      <p className="mt-0.5 text-xs font-semibold sm:text-sm">
                        Lentes e próteses em tempo recorde
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating mini preview card */}
                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#E5DEC9] bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:mx-4 sm:-mt-6 sm:relative sm:z-10">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/digital-chairside.jpg"
                      alt="Escaneamento intraoral 3D digital"
                      className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E5DEC9]"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#96742B] uppercase">
                        Atendimento Humanizado
                      </p>
                      <p className="text-sm font-semibold text-[#1B1916]">
                        Seg a Qui: 08h–12h e 14h–18h · Sex: 08h–18h
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLINIC_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden shrink-0 rounded-full border border-[#E2D6BA] px-3.5 py-1.5 text-xs font-semibold text-[#1B1916] transition-colors hover:border-[#B89342] hover:text-[#96742B] sm:inline-flex"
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
