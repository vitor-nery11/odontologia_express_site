import React from 'react';
import CountUp from './reactbits/CountUp';
import AnimatedContent from './reactbits/AnimatedContent';

const METRICS = [
  {
    value: 5.0,
    decimals: 1,
    suffix: ' ★',
    label: 'Nota máxima no Google',
    detail: 'Avaliação 10/10 na confiança dos pacientes',
  },
  {
    value: 29,
    decimals: 0,
    suffix: '+',
    label: 'Avaliações 5 estrelas',
    detail: 'Reconhecimento pela flexibilidade e acolhimento',
  },
  {
    value: 1,
    decimals: 0,
    suffix: 'ª',
    label: 'Panorâmica em Ipixuna',
    detail: 'Pioneira em radiografia panorâmica própria',
  },
  {
    value: 18,
    decimals: 0,
    suffix: 'h',
    label: 'Atendimento até às 18:00',
    detail: 'Disponibilidade de horários no Centro da cidade',
  },
];

export const MetricsBand: React.FC = () => {
  return (
    <section className="border-y border-[#EBDCDC] bg-[#F6EFEF]/85 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={20} duration={0.65} stagger={0.08}>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {METRICS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col border-l-2 border-[#C81E1E]/70 pl-4 sm:pl-5"
              >
                <div className="font-display text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl">
                  <CountUp
                    to={item.value}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    duration={1.8}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-[#18181B]">{item.label}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#52525B]">{item.detail}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
