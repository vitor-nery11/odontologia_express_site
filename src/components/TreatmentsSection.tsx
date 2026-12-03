import React from 'react';
import {
  Sparkles,
  Clock,
  ShieldCheck,
  ScanLine,
  HeartHandshake,
  Smile,
  ArrowUpRight,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import AnimatedContent from './reactbits/AnimatedContent';
import { TREATMENTS, buildWhatsAppUrl, type TreatmentItem } from '../data/clinicData';

const ICON_MAP: Record<TreatmentItem['iconName'], React.FC<{ className?: string }>> = {
  Sparkles,
  Clock,
  ShieldCheck,
  ScanLine,
  HeartHandshake,
  Smile,
};

export const TreatmentsSection: React.FC = () => {
  return (
    <section id="tratamentos" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#96742B] uppercase">
              Especialidades & Soluções
            </span>
            <BlurText
              text="Odontologia de precisão pensada para o seu conforto"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1B1916] sm:text-4xl lg:text-[2.75rem]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C564D] sm:text-base">
            Cada plano de tratamento une tecnologia digital, materiais de alta estética e um
            atendimento próximo para devolver sua confiança ao sorrir.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <AnimatedContent
                key={item.id}
                distance={28}
                duration={0.65}
                delay={idx * 0.06}
                className="h-full"
              >
                <SpotlightCard
                  theme="light"
                  spotlightColor="#C8A34E"
                  intensity={0.28}
                  borderGlow={0.65}
                  spotlightSize={260}
                  className="flex h-full flex-col justify-between rounded-3xl border border-[#E6DFCF] bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#EDE3CC] bg-[#FAF6EC] text-[#96742B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#F3EFE7] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#6E5623] uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl leading-snug font-semibold text-[#1B1916]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#5C564D]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F0EAE0] pt-4">
                    <span className="text-xs font-medium text-[#7A6A4B]">{item.highlight}</span>
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de saber mais sobre ${item.title} na Odonto Express Itabuna.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B1916] transition-colors hover:text-[#96742B]"
                    >
                      Agendar
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
};
