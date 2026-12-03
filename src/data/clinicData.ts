export interface TreatmentItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlight: string;
  iconName: 'Sparkles' | 'Clock' | 'ShieldCheck' | 'ScanLine' | 'HeartHandshake' | 'Smile';
}

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
  rating: number;
}

export interface WorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CLINIC_INFO = {
  name: 'Odontoface Ilhéus',
  fullTitle: 'Odontoface Ilhéus - Clínica Odontológica e Estética',
  tagline: 'Há 17 anos Transformando Sorrisos e Vidas na Bahia!',
  address: 'Av. Canavieiras, 221 – Boa Vista, Ilhéus – BA, 45652-412',
  shortAddress: 'Av. Canavieiras, 221 · Boa Vista, Ilhéus – BA',
  phoneDisplay: '(73) 98867-4473',
  phoneE164: '5573988674473',
  instagramHandle: '@odontofaceitabuna',
  instagramUrl: 'https://www.instagram.com/odontofaceitabuna/',
  linktreeUrl: 'https://linktr.ee/Clinicasodontoface',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Odontoface+Ilheus+Av.+Canavieiras,+221+-+Boa+Vista,+Ilheus+-+BA,+45652-412',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Av.+Canavieiras,+221+-+Boa+Vista,+Ilheus+-+BA,+45652-412&output=embed',
  googleRating: 4.7,
  googleReviewsCount: 224,
  yearsExperience: 17,
  hours: [
    { days: 'Atendimento em dois turnos', time: 'Manhã até 12h · Reabre às 14h' },
    { days: 'Agendamento prévio', time: 'Consulte horários disponíveis via WhatsApp' },
  ],
  hoursNote: 'Recepção e exames integrados em um só lugar na Boa Vista.',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá, vim pelo site da Odontoface Ilhéus! Gostaria de tirar uma dúvida ou agendar uma avaliação.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://api.whatsapp.com/send?phone=${CLINIC_INFO.phoneE164}&text=${text}`;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implantes-dentarios',
    title: 'Implantes Dentários',
    tag: 'Implantes em um só lugar',
    description:
      'Reposição segura de um ou mais dentes perdidos com planejamento completo, devolvendo firmeza na mastigação, conforto e segurança ao sorrir.',
    highlight: 'Avaliação e planejamento integrados',
    iconName: 'ShieldCheck',
  },
  {
    id: 'protese-protocolo',
    title: 'Prótese Protocolo, Dentaduras e Pontes',
    tag: 'Reabilitação Oral',
    description:
      'Soluções completas em próteses fixas sobre implantes (protocolo), pontes e próteses removíveis projetadas para estabilidade, estética e bem-estar diário.',
    highlight: 'Estabilidade e conforto ao falar e mastigar',
    iconName: 'Clock',
  },
  {
    id: 'clareamento-dental',
    title: 'Clareamento Dental',
    tag: 'Estética do Sorriso',
    description:
      'Protocolos clínicos supervisionados para devolver a luminosidade natural dos dentes com segurança, proteção do esmalte e resultados harmônicos.',
    highlight: 'Resultados que elevam sua autoestima',
    iconName: 'Sparkles',
  },
  {
    id: 'estetica-dental',
    title: 'Odontologia Estética & Facetas',
    tag: 'Harmonia Facial',
    description:
      'Tratamentos estéticos personalizados para corrigir forma, cor e proporção dos dentes, respeitando a naturalidade e a expressão de cada paciente.',
    highlight: 'Planejamento estético individualizado',
    iconName: 'Smile',
  },
  {
    id: 'exames-diagnostico',
    title: 'Avaliação & Exames em um só Lugar',
    tag: 'Diagnóstico Completo',
    description:
      'Estrutura integrada da recepção aos exames para agilizar seu diagnóstico e oferecer acompanhamento clínico completo sem deslocamentos desnecessários.',
    highlight: 'Mais praticidade desde a primeira visita',
    iconName: 'ScanLine',
  },
  {
    id: 'atendimento-acolhedor',
    title: 'Clínica Geral & Prevenção',
    tag: 'Cuidado Contínuo',
    description:
      'Consultas preventivas, profilaxia e cuidados essenciais conduzidos por uma equipe exemplar, garantindo saúde bucal duradoura para toda a família.',
    highlight: 'Atendimento humano e atencioso',
    iconName: 'HeartHandshake',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Recepção Acolhedora & Escuta Atenta',
    subtitle: 'Você se sente em casa desde a chegada',
    description:
      'Nossa equipe recebe você com atenção e cuidado na Av. Canavieiras, ouvindo suas queixas, objetivos estéticos e expectativas com tranquilidade.',
  },
  {
    step: '02',
    title: 'Exames e Planejamento em um só Lugar',
    subtitle: 'Diagnóstico ágil e transparente',
    description:
      'Realizamos avaliação clínica completa e exames integrados para definir o melhor plano — seja implante, prótese protocolo, ponte ou clareamento.',
  },
  {
    step: '03',
    title: 'Transformação do Sorriso e Autoestima',
    subtitle: '17 anos de experiência na Bahia',
    description:
      'Executamos seu tratamento com precisão técnica, acompanhamento próximo e foco em resultados que devolvem confiança para sorrir sem receio.',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'Lugar muito acolhedor, com uma equipe de profissionais exemplar.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote: 'Desde a recepção ate exames, médicos.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
];

export const CLINIC_DIFFERENTIALS = [
  {
    title: '17 Anos na Bahia',
    description: 'Tradição e experiência consolidada transformando sorrisos e vidas na região.',
  },
  {
    title: 'Tudo em um só Lugar',
    description: 'Da recepção acolhedora aos exames e reabilitação com implantes e próteses.',
  },
  {
    title: 'Equipe Exemplar',
    description: 'Profissionais dedicados à odontologia estética, implantodontia e clínica geral.',
  },
  {
    title: 'Localização Central em Ilhéus',
    description: 'Fácil acesso na Av. Canavieiras, 221 – Boa Vista, Ilhéus – BA.',
  },
];
