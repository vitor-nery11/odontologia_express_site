import React, { useState } from 'react';
import { CheckCircle2, ScanLine, Sparkles } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import ShinyText from './reactbits/ShinyText';
import { WORKFLOW_STEPS, buildWhatsAppUrl } from '../data/clinicData';

export const DigitalWorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="fluxo-digital"
      className="relative overflow-hidden bg-[#18181B] py-20 text-white sm:py-24"
    >
      {/* Subtle crimson & coral glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C81E1E]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#E04826]/12 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual showcase */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={30} duration={0.8}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#232329] shadow-2xl">
                <img
                  src="/images/oraldents-panoramic.jpg"
                  alt="Sala de Radiografia Panorâmica digital na OralDents Ipixuna do Pará"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18181B]/85 via-transparent to-transparent"
                />

                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#18181B]/85 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E]/30 text-[#FCA5A5]">
                      <ScanLine className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#FCA5A5] uppercase">
                        Radiografia Panorâmica
                      </p>
                      <p className="text-sm font-medium text-white">
                        Diagnóstico preciso sem sair de Ipixuna
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#FCA5A5]/40 bg-[#C81E1E]/25 px-3 py-1 text-xs font-semibold text-[#FEE2E2]">
                    1ª Clínica da Cidade
                  </span>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Interactive journey steps */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FCA5A5]/30 bg-white/5 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#FCA5A5]" />
              <ShinyText
                text="Diferencial OralDents Ipixuna"
                color="#FCA5A5"
                shineColor="#FFFFFF"
                speed={3.2}
                className="text-xs font-semibold tracking-wider uppercase"
              />
            </div>

            <BlurText
              text="Diagnóstico completo no local e horários que cabem na sua rotina"
              animateBy="words"
              direction="bottom"
              delay={65}
              className="mt-4 font-display text-3xl leading-tight font-semibold text-white sm:text-4xl"
            />

            <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
              Como a primeira clínica a implantar Radiografia Panorâmica em Ipixuna do Pará,
              oferecemos agilidade desde a primeira consulta — unindo exame de imagem no local,
              equipe dedicada e flexibilidade no atendimento.
            </p>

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
                        ? 'border-[#EF4444]/75 bg-white/[0.09] shadow-[0_10px_30px_-15px_rgba(200,30,30,0.45)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[#C81E1E] text-white'
                            : 'bg-white/10 text-[#D4D4D8]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-semibold text-white">
                            {item.title}
                          </h3>
                          {isActive && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#FCA5A5]">
                          {item.subtitle}
                        </p>
                        {isActive && (
                          <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7]">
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
                  'Olá! Gostaria de agendar uma consulta ou radiografia panorâmica na OralDents Ipixuna.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C81E1E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
              >
                Agendar Consulta ou Exame
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
