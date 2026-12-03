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
  name: 'OralDents Ipixuna',
  fullTitle: 'OralDents | Clínica Odontológica em Ipixuna',
  tagline: 'Sorrisos saudáveis começam aqui',
  address: 'Tv. Padre José de Anchieta, s/n – Centro, Ipixuna do Pará – PA, 68632-000',
  addressReference: 'De esquina com o Banco do Brasil · Centro',
  shortAddress: 'Tv. Padre José de Anchieta, s/n · Centro, Ipixuna do Pará',
  phoneDisplay: '(91) 98585-2318',
  phoneE164: '5591985852318',
  instagramHandle: '@oraldentsodontologia',
  instagramUrl: 'https://www.instagram.com/oraldentsodontologia/',
  bioSiteUrl: 'https://bio.site/OralDents.Ipixuna',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=OralDents+Tv.+Padre+Jose+de+Anchieta,+Centro,+Ipixuna+do+Para+-+PA,+68632-000',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Tv.+Padre+Jose+de+Anchieta,+Ipixuna+do+Para+-+PA,+68632-000&output=embed',
  googleRating: 5.0,
  googleReviewsCount: 29,
  hours: [
    { days: 'Atendimento diário', time: 'Aberto até às 18:00' },
    { days: 'Horários flexíveis', time: 'Disponibilidade sob medida via WhatsApp' },
  ],
  hoursNote: 'Flexibilidade e disponibilidade no atendimento no Centro de Ipixuna do Pará.',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Vim pelo site da OralDents Ipixuna e gostaria de agendar uma consulta de avaliação.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://api.whatsapp.com/send?phone=${CLINIC_INFO.phoneE164}&text=${text}`;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'radiografia-panoramica',
    title: 'Radiografia Panorâmica na Clínica',
    tag: 'Pioneira em Ipixuna',
    description:
      'Primeira clínica odontológica de Ipixuna do Pará a implantar Radiografia Panorâmica própria — exame rápido, confortável e diagnóstico imediato no mesmo lugar.',
    highlight: 'Exame de imagem sem sair da clínica',
    iconName: 'ScanLine',
  },
  {
    id: 'ortodontia-manutencao',
    title: 'Ortodontia & Manutenção de Aparelhos',
    tag: 'Alinhamento do Sorriso',
    description:
      'Acompanhamento ortodôntico próximo e pontual para manter o tratamento sempre no caminho certo, com consultas de manutenção organizadas e flexíveis.',
    highlight: 'Evolução contínua e segura',
    iconName: 'Clock',
  },
  {
    id: 'reposicao-dentaria',
    title: 'Implantes, Próteses & Reabilitação',
    tag: 'Função & Saúde',
    description:
      'Perder um dente vai muito além da estética. Oferecemos planejamento personalizado para devolver firmeza ao mastigar, equilíbrio bucal e confiança ao sorrir.',
    highlight: 'Cuidado completo além da estética',
    iconName: 'ShieldCheck',
  },
  {
    id: 'clinica-geral-familia',
    title: 'Clínica Geral para Toda a Família',
    tag: 'Atendimento Único',
    description:
      'Aqui cada paciente é único: atendemos crianças, jovens e adultos com leveza, paciência, prevenção e tratamentos restauradores de alta qualidade.',
    highlight: 'Ambiente acolhedor e familiar',
    iconName: 'HeartHandshake',
  },
  {
    id: 'estetica-clareamento',
    title: 'Estética Dental & Clareamento',
    tag: 'Sorrisos Saudáveis',
    description:
      'Procedimentos estéticos que valorizam a naturalidade e luminosidade dos dentes, sempre priorizando a saúde da estrutura dental.',
    highlight: 'Harmonia e brilho natural',
    iconName: 'Sparkles',
  },
  {
    id: 'consulta-avaliacao',
    title: 'Consulta de Avaliação Completa',
    tag: 'Diagnóstico Personalizado',
    description:
      'Avaliação detalhada com apoio de imagem panorâmica quando indicada, explicando cada etapa do plano de cuidado com total transparência.',
    highlight: 'Atendimento flexível até às 18h',
    iconName: 'Smile',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Atendimento Flexível e Acolhedor',
    subtitle: 'Aqui cada paciente é único',
    description:
      'Agendamento prático pelo WhatsApp com horários flexíveis até às 18:00, no coração de Ipixuna do Pará, de esquina com o Banco do Brasil.',
  },
  {
    step: '02',
    title: 'Radiografia Panorâmica & Diagnóstico no Local',
    subtitle: 'Tecnologia pioneira em Ipixuna',
    description:
      'Primeira clínica da cidade com aparelho próprio de Radiografia Panorâmica, oferecendo visão completa da arcada e mais agilidade no seu plano de tratamento.',
  },
  {
    step: '03',
    title: 'Cuidado Completo com Confiança 10/10',
    subtitle: 'Acompanhamento próximo em cada etapa',
    description:
      'Da manutenção ortodôntica à reabilitação e clínica geral, acompanhamos a evolução do seu sorriso com carinho, transparência e excelência técnica.',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'Flexibilidade e disponibilidade no atendimento são os diferenciais, recomendo.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote: 'Ótimo atendimento, ótimos profissionais.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote: 'A melhor clínica da região, confio muito no trabalho deles 10/10',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
];

export const CLINIC_DIFFERENTIALS = [
  {
    title: 'Radiografia Panorâmica Própria',
    description: 'Primeira clínica de Ipixuna a implantar exame panorâmico no próprio espaço.',
  },
  {
    title: 'Flexibilidade de Horários',
    description: 'Disponibilidade elogiada pelos pacientes, com atendimento até às 18:00.',
  },
  {
    title: 'Atendimento Humanizado',
    description: 'Cuidado individualizado para adultos e crianças: aqui cada paciente é único.',
  },
  {
    title: 'Localização Privilegiada',
    description: 'Tv. Padre José de Anchieta, s/n — de esquina com o Banco do Brasil.',
  },
];
