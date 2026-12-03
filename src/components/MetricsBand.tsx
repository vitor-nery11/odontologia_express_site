import React from 'react';
import CountUp from './reactbits/CountUp';
import AnimatedContent from './reactbits/AnimatedContent';

const METRICS = [
  {
    value: 5.0,
    decimals: 1,
    suffix: ' ★',
    label: 'Nota máxima no Google',
    detail: 'Excelência reconhecida pelos pacientes',
  },
  {
    value: 32,
    decimals: 0,
    suffix: '+',
    label: 'Avaliações 5 estrelas',
    detail: 'Credibilidade e acolhimento em Itabuna',
  },
  {
    value: 24,
    decimals: 0,
    suffix: 'h',
    label: 'Fluxo Digital Express',
    detail: 'Lentes e próteses em tempo recorde*',
  },
  {
    value: 100,
    decimals: 0,
    suffix: '%',
    label: 'Planejamento Digital 3D',
    detail: 'Escaneamento preciso sem moldes desconfortáveis',
  },
];

export const MetricsBand: React.FC = () => {
  return (
    <section className="border-y border-[#E6DFCF] bg-[#F3EFE7]/85 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={20} duration={0.65} stagger={0.08}>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {METRICS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col border-l-2 border-[#D4B46A]/65 pl-4 sm:pl-5"
              >
                <div className="font-display text-3xl font-semibold tracking-tight text-[#1B1916] sm:text-4xl">
                  <CountUp
                    to={item.value}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    duration={1.8}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-[#1B1916]">{item.label}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#5C564D]">{item.detail}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
        <p className="mt-5 text-[11px] text-[#787166]">
          *Prazos express variam conforme indicação clínica e planejamento individual realizado após avaliação.
        </p>
      </div>
    </section>
  );
};
