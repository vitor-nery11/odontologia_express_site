import React from 'react';
import {
  ScanLine,
  Clock,
  HeartHandshake,
  MapPin,
  ExternalLink,
  SmilePlus,
} from 'lucide-react';
import BlurText from './reactbits/BlurText';
import AnimatedContent from './reactbits/AnimatedContent';
import { InstagramIcon } from './OdontoLogo';
import { CLINIC_DIFFERENTIALS, CLINIC_INFO } from '../data/clinicData';

const DIFF_ICONS = [ScanLine, Clock, HeartHandshake, MapPin];

export const AboutClinicSection: React.FC = () => {
  return (
    <section id="sobre" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left story & differentials */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#C81E1E] uppercase">
              Sobre a OralDents
            </span>
            <BlurText
              text="Aqui cada paciente é único, do primeiro sorriso ao acompanhamento"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#18181B] sm:text-4xl lg:text-[2.75rem]"
            />

            <AnimatedContent distance={24} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                Na <strong className="font-semibold text-[#18181B]">OralDents Ipixuna</strong>,
                acreditamos que cuidar da saúde bucal deve ser uma experiência tranquila, clara e
                acolhedora. Unimos atendimento humano para toda a família, ortodontia, reposição
                dentária e tecnologia em imagem no Centro da cidade.
              </p>

              {/* Highlights Pill Strip matching Instagram highlights */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Clientes', 'Depoimentos', 'Feedbacks', 'Dúvidas', 'Equipe'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EBDCDC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#18181B] shadow-2xs"
                  >
                    <SmilePlus className="h-3.5 w-3.5 text-[#C81E1E]" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Differentials grid */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CLINIC_DIFFERENTIALS.map((diff, index) => {
                  const Icon = DIFF_ICONS[index % DIFF_ICONS.length];
                  return (
                    <div
                      key={diff.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#EBDCDC]/80 bg-[#F6EFEF]/80 p-4"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#C81E1E]" />
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-[#18181B]">
                          {diff.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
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
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#E4D5D5] bg-white px-5 py-2.5 text-sm font-semibold text-[#18181B] shadow-2xs transition-all hover:border-[#C81E1E] hover:text-[#C81E1E]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#C81E1E]" />
                  Instagram ({CLINIC_INFO.instagramHandle})
                </a>

                <a
                  href={CLINIC_INFO.bioSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-2.5 text-sm font-semibold text-[#C81E1E] transition-colors hover:bg-[#FEF2F2]"
                >
                  Conheça nossos serviços
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </AnimatedContent>
          </div>

          {/* Right warm smile portrait */}
          <div className="lg:col-span-6">
            <AnimatedContent distance={30} duration={0.8}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] border border-[#EBDCDC] bg-[#F6EFEF] shadow-[0_24px_54px_-22px_rgba(24,24,27,0.2)]">
                  <img
                    src="/images/oraldents-smile.jpg"
                    alt="Paciente sorrindo com saúde e confiança na OralDents Ipixuna"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Floating badge */}
                <div className="mt-4 rounded-2xl border border-[#EBDCDC] bg-white p-5 shadow-md sm:absolute sm:right-6 sm:-bottom-6 sm:mt-0 sm:max-w-xs">
                  <p className="text-xs font-bold tracking-wider text-[#C81E1E] uppercase">
                    OralDents Ipixuna
                  </p>
                  <p className="mt-1 font-display text-xl leading-snug font-semibold text-[#18181B]">
                    “Perder um dente vai muito além da estética. Cuide da sua saúde bucal conosco.”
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
