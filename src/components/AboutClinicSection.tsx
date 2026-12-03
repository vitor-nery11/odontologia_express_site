import React from 'react';
import {
  Accessibility,
  CreditCard,
  HeartHandshake,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import { InstagramIcon } from './OdontoLogo';
import { CLINIC_DIFFERENTIALS, CLINIC_INFO } from '../data/clinicData';

const DIFF_ICONS = [HeartHandshake, Accessibility, CreditCard, Sparkles];

export const AboutClinicSection: React.FC = () => {
  return (
    <section id="sobre" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left story & team */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#96742B] uppercase">
              A Clínica & Nossa Equipe
            </span>
            <BlurText
              text="O seu sorriso é o ponto de virada"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1B1916] sm:text-4xl lg:text-[2.75rem]"
            />

            <AnimatedContent distance={24} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-[#5C564D]">
                Na <strong className="font-semibold text-[#1B1916]">Odonto Express Itabuna</strong>,
                tecnologia e cuidado humano caminham juntos. Liderada por{' '}
                <strong className="font-semibold text-[#1B1916]">Dr. Jenival</strong> e{' '}
                <strong className="font-semibold text-[#1B1916]">Dra. Emilli</strong>, nossa
                equipe é reconhecida em Itabuna e região pelo atendimento acolhedor, transparência
                e excelência em cada detalhe.
              </p>

              {/* Team highlight cards */}
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E6DFCF] bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF6EC] text-[#96742B]">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#1B1916]">
                        Dr. Jenival
                      </p>
                      <p className="text-xs text-[#5C564D]">
                        Implantes & Cirurgia Guiada Digital
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6DFCF] bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF6EC] text-[#96742B]">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#1B1916]">
                        Dra. Emilli
                      </p>
                      <p className="text-xs text-[#5C564D]">
                        Lentes Cerâmicas & Fluxo Digital
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comfort & Accessibility grid */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CLINIC_DIFFERENTIALS.map((diff, index) => {
                  const Icon = DIFF_ICONS[index % DIFF_ICONS.length];
                  return (
                    <div
                      key={diff.title}
                      className="flex items-start gap-3 rounded-2xl bg-[#F3EFE7]/75 p-4"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#96742B]" />
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-[#1B1916]">
                          {diff.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C564D]">
                          {diff.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Instagram CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#DFD5BE] bg-white px-5 py-2.5 text-sm font-semibold text-[#1B1916] shadow-2xs transition-all hover:border-[#B89342] hover:text-[#96742B]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#B89342]" />
                  Acompanhe no Instagram ({CLINIC_INFO.instagramHandle})
                </a>
              </div>
            </AnimatedContent>
          </div>

          {/* Right warm smile portrait */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={30} duration={0.8}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] border border-[#E5DEC9] bg-[#F3EFE7] shadow-[0_24px_54px_-22px_rgba(27,25,22,0.2)]">
                  <img
                    src="/images/radiant-smile.jpg"
                    alt="Paciente sorrindo com naturalidade e confiança na Odonto Express Itabuna"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Floating badge */}
                <div className="mt-4 rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-md sm:absolute sm:right-6 sm:-bottom-6 sm:mt-0 sm:max-w-xs">
                  <p className="text-xs font-bold tracking-wider text-[#96742B] uppercase">
                    Autoestima & Confiança
                  </p>
                  <p className="mt-1 font-display text-xl leading-snug font-semibold text-[#1B1916]">
                    “Transformar não só o seu sorriso, mas a forma como você se vê.”
                  </p>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
};
