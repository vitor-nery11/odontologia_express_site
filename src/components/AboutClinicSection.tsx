import React from 'react';
import {
  Award,
  Building2,
  HeartHandshake,
  MapPin,
  ExternalLink,
  SmilePlus,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import { InstagramIcon } from './OdontoLogo';
import { CLINIC_DIFFERENTIALS, CLINIC_INFO } from '../data/clinicData';

const DIFF_ICONS = [Award, Building2, HeartHandshake, MapPin];

export const AboutClinicSection: React.FC = () => {
  return (
    <section id="sobre" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left story & differentials */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#1B56A8] uppercase">
              Sobre a Odontoface
            </span>
            <BlurText
              text="Há 17 anos transformando sorrisos e vidas na Bahia"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#0D2448] sm:text-4xl lg:text-[2.75rem]"
            />

            <AnimatedContent distance={24} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
                A <strong className="font-semibold text-[#0D2448]">Odontoface Ilhéus</strong> une
                experiência, acolhimento e tecnologia para cuidar do seu sorriso em todas as fases.
                Seja para recuperar a segurança ao mastigar com implantes e próteses, ou para
                realçar a estética com clareamento dental, nosso compromisso é entregar resultados
                que elevam sua autoestima.
              </p>

              {/* Highlights Pill Strip inspired by Instagram highlights */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Pacientes', 'Clínica Moderna', 'Depoimentos Reais', 'Especialidades'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE4EE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0D2448] shadow-2xs"
                    >
                      <SmilePlus className="h-3.5 w-3.5 text-[#1B56A8]" />
                      {tag}
                    </span>
                  )
                )}
              </div>

              {/* Differentials grid */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CLINIC_DIFFERENTIALS.map((diff, index) => {
                  const Icon = DIFF_ICONS[index % DIFF_ICONS.length];
                  return (
                    <div
                      key={diff.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#DCE4EE]/80 bg-[#EEF3F8]/75 p-4"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#1B56A8]" />
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-[#0D2448]">
                          {diff.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">
                          {diff.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#CBD7E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D2448] shadow-2xs transition-all hover:border-[#1B56A8] hover:text-[#1B56A8]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#1B56A8]" />
                  Instagram ({CLINIC_INFO.instagramHandle})
                </a>

                <a
                  href={CLINIC_INFO.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-2.5 text-sm font-semibold text-[#1B56A8] transition-colors hover:bg-[#EFF5FC]"
                >
                  Links Oficiais Odontoface
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </AnimatedContent>
          </div>

          {/* Right warm smile portrait */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={30} duration={0.8}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] border border-[#DCE4EE] bg-[#EEF3F8] shadow-[0_24px_54px_-22px_rgba(13,36,72,0.2)]">
                  <img
                    src="/images/odontoface-smile.jpg"
                    alt="Paciente sorrindo com confiança na Odontoface Ilhéus"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Floating badge */}
                <div className="mt-4 rounded-2xl border border-[#DCE4EE] bg-white p-5 shadow-md sm:absolute sm:right-6 sm:-bottom-6 sm:mt-0 sm:max-w-xs">
                  <p className="text-xs font-bold tracking-wider text-[#1B56A8] uppercase">
                    Estética · Implante · Prótese
                  </p>
                  <p className="mt-1 font-display text-xl leading-snug font-semibold text-[#0D2448]">
                    “Resultados que elevam sua autoestima e devolvem o prazer de sorrir.”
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
