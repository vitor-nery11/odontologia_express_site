import React, { useState } from 'react';
import { CheckCircle2, Cpu, Sparkles } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import ShinyText from './reactbits/ShinyText';
import { WORKFLOW_STEPS, buildWhatsAppUrl } from '../data/clinicData';

export const DigitalWorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="fluxo-digital"
      className="relative overflow-hidden bg-[#1B1916] py-20 text-[#FAF8F4] sm:py-24"
    >
      {/* Subtle golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#B89342]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#D4B46A]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual showcase */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={30} duration={0.8}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#25221E] shadow-2xl">
                <img
                  src="/images/digital-chairside.jpg"
                  alt="Fluxo digital com escaneamento intraoral 3D na Odonto Express Itabuna"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1916]/80 via-transparent to-transparent"
                />

                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#1B1916]/80 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B89342]/20 text-[#D4B46A]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#D4B46A] uppercase">
                        Sistema Chairside
                      </p>
                      <p className="text-sm font-medium text-[#FAF8F4]">
                        Lentes e próteses em tempo recorde
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#D4B46A]/40 bg-[#D4B46A]/15 px-3 py-1 text-xs font-semibold text-[#E8CF8E]">
                    Menos etapas · Mais precisão
                  </span>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Interactive workflow steps */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B46A]/30 bg-white/5 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D4B46A]" />
              <ShinyText
                text="Diferencial Odonto Express Digital"
                color="#D4B46A"
                shineColor="#FFF2CE"
                speed={3.2}
                className="text-xs font-semibold tracking-wider uppercase"
              />
            </div>

            <BlurText
              text="Tecnologia que respeita o seu tempo e o seu bem-estar"
              animateBy="words"
              direction="bottom"
              delay={65}
              className="mt-4 font-display text-3xl leading-tight font-semibold text-[#FAF8F4] sm:text-4xl"
            />

            <p className="mt-4 text-sm leading-relaxed text-[#CFC8BC] sm:text-base">
              Do escaneamento 3D à entrega final, o fluxo digital elimina esperas longas e traz
              previsibilidade — seja em reabilitações estéticas com cerâmica ou implantes guiados
              com máximo conforto.
            </p>

            {/* Step Selector */}
            <div className="mt-8 space-y-3.5">
              {WORKFLOW_STEPS.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      isActive
                        ? 'border-[#D4B46A]/70 bg-white/[0.08] shadow-[0_10px_30px_-15px_rgba(212,180,106,0.35)]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[#D4B46A] text-[#1B1916]'
                            : 'bg-white/10 text-[#CFC8BC]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-semibold text-[#FAF8F4]">
                            {item.title}
                          </h3>
                          {isActive && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4B46A]" />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#D4B46A]">
                          {item.subtitle}
                        </p>
                        {isActive && (
                          <p className="mt-2.5 text-sm leading-relaxed text-[#D8D2C7]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de entender como funciona o fluxo digital Chairside na Odonto Express Itabuna.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4B46A] px-6 py-3 text-sm font-semibold text-[#1B1916] transition-colors hover:bg-[#E5C675]"
              >
                Tirar dúvidas sobre o Fluxo Digital
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
