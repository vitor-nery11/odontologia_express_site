import React from 'react';
import CountUp from './reactbits/CountUp';
import AnimatedContent from './reactbits/AnimatedContent';

const METRICS = [
  {
    value: 17,
    decimals: 0,
    suffix: ' anos',
    label: 'Transformando sorrisos',
    detail: 'História consolidada cuidando de vidas na Bahia',
  },
  {
    value: 4.7,
    decimals: 1,
    suffix: ' ★',
    label: 'Avaliação no Google',
    detail: 'Reconhecimento pela atenção e acolhimento',
  },
  {
    value: 224,
    decimals: 0,
    suffix: '+',
    label: 'Avaliações registradas',
    detail: 'Pacientes atendidos em Ilhéus e região',
  },
  {
    value: 100,
    decimals: 0,
    suffix: '%',
    label: 'Estrutura integrada',
    detail: 'Da recepção aos exames e reabilitação completa',
  },
];

export const MetricsBand: React.FC = () => {
  return (
    <section className="border-y border-[#DCE4EE] bg-[#EEF3F8]/85 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={20} duration={0.65} stagger={0.08}>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {METRICS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col border-l-2 border-[#1B56A8]/65 pl-4 sm:pl-5"
              >
                <div className="font-display text-3xl font-semibold tracking-tight text-[#0D2448] sm:text-4xl">
                  <CountUp
                    to={item.value}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    duration={1.8}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-[#0D2448]">{item.label}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#4A5568]">{item.detail}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
