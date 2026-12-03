import React from 'react';
import { Star, Quote, ExternalLink } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import AnimatedContent from './reactbits/AnimatedContent';
import { CLINIC_INFO, GOOGLE_REVIEWS } from '../data/clinicData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="border-y border-[#E6DFCF] bg-[#F3EFE7]/75 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#96742B] uppercase">
              Avaliações Reais
            </span>
            <BlurText
              text="A confiança de quem já sorri com a gente"
              animateBy="words"
              direction="bottom"
              delay={70}
              className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1B1916] sm:text-4xl"
            />
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#E2D6BA] bg-white px-5 py-3 shadow-2xs">
            <div className="text-right">
              <p className="font-display text-2xl leading-none font-bold text-[#1B1916]">5,0</p>
              <p className="mt-0.5 text-[11px] font-medium text-[#5C564D]">
                {CLINIC_INFO.googleReviewsCount} avaliações no Google
              </p>
            </div>
            <div className="h-8 w-px bg-[#E6DFCF]" />
            <div className="flex items-center gap-0.5 text-[#D49B27]" aria-label="5 estrelas no Google">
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
                spotlightColor="#C8A34E"
                intensity={0.22}
                borderGlow={0.55}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#E6DFCF] bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#D49B27]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#D4B46A]/70" />
                  </div>

                  <p className="mt-5 font-display text-xl leading-relaxed font-medium text-[#1B1916]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F0EAE0] pt-4 text-xs text-[#5C564D]">
                  <span className="font-semibold text-[#1B1916]">Paciente Odonto Express</span>
                  <span>{review.source}</span>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={CLINIC_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#96742B] transition-colors hover:text-[#1B1916]"
          >
            Ver localização e comentários no Google
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
