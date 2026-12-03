import React from 'react';
import { Star, Quote, ExternalLink } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import AnimatedContent from './reactbits/AnimatedContent';
import { CLINIC_INFO, GOOGLE_REVIEWS } from '../data/clinicData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="border-y border-[#DCE4EE] bg-[#EEF3F8]/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#1B56A8] uppercase">
              Avaliações no Google
            </span>
            <BlurText
              text="O reconhecimento de centenas de pacientes em Ilhéus"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#0D2448] sm:text-4xl"
            />
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#CBD7E6] bg-white px-5 py-3 shadow-2xs">
            <div className="text-right">
              <p className="font-display text-2xl leading-none font-bold text-[#0D2448]">4,7</p>
              <p className="mt-0.5 text-[11px] font-medium text-[#4A5568]">
                {CLINIC_INFO.googleReviewsCount} avaliações no Google
              </p>
            </div>
            <div className="h-8 w-px bg-[#DCE4EE]" />
            <div className="flex items-center gap-0.5 text-[#EAB308]" aria-label="Nota 4,7 no Google">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <AnimatedContent
              key={review.id}
              distance={26}
              duration={0.65}
              delay={idx * 0.08}
              className="h-full"
            >
              <SpotlightCard
                theme="light"
                spotlightColor="#2563EB"
                intensity={0.2}
                borderGlow={0.55}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE4EE] bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#EAB308]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#1B56A8]/45" />
                  </div>

                  <p className="mt-5 font-display text-xl leading-relaxed font-medium text-[#0D2448]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EDF2F7] pt-4 text-xs text-[#4A5568]">
                  <span className="font-semibold text-[#0D2448]">Paciente Odontoface</span>
                  <span>{review.source}</span>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}

          {/* 3rd Highlight Card: 224 public Google reviews summary */}
          <AnimatedContent distance={26} duration={0.65} delay={0.16} className="h-full">
            <SpotlightCard
              theme="dark"
              spotlightColor="#60A5FA"
              intensity={0.28}
              borderGlow={0.65}
              style={
                {
                  '--spotlight-card-surface': '#0D2448',
                  '--spotlight-card-border': 'rgba(147, 197, 253, 0.25)',
                } as React.CSSProperties
              }
              className="flex h-full flex-col justify-between rounded-3xl p-7 text-white"
            >
              <div>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#93C5FD] uppercase">
                  Transparência Google
                </span>
                <p className="mt-5 font-display text-3xl leading-tight font-semibold text-white">
                  4,7 estrelas com 224 avaliações públicas
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Confira todos os comentários, fotos da clínica e rotas diretamente no perfil
                  oficial da Odontoface Ilhéus no Google Maps.
                </p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <a
                  href={CLINIC_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#93C5FD] transition-colors hover:text-white"
                >
                  Ler avaliações completas no Google
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
