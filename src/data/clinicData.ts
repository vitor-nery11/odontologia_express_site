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
  name: 'Odonto Express Itabuna',
  brandTitle: 'Odonto Express Digital',
  tagline: 'Clínica Odontológica especializada no fluxo digital',
  address: 'R. Alm. Barroso, 96 – Centro, Itabuna – BA, 45600-290',
  shortAddress: 'R. Alm. Barroso, 96 · Centro, Itabuna – BA',
  phoneDisplay: '(73) 98183-3403',
  phoneE164: '5573981833403',
  instagramHandle: '@odontoexpressitabuna',
  instagramUrl: 'https://www.instagram.com/odontoexpressitabuna/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Odonto+Express+Itabuna+R.+Alm.+Barroso,+96+-+Centro,+Itabuna+-+BA,+45600-290',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=R.+Alm.+Barroso,+96+-+Centro,+Itabuna+-+BA,+45600-290&output=embed',
  googleRating: 5.0,
  googleReviewsCount: 32,
  hours: [
    { days: 'Segunda a Quinta', time: '08h às 12h · 14h às 18h' },
    { days: 'Sexta-feira', time: '08h às 18h' },
  ],
  hoursNote: 'Atendimento recomendado mediante agendamento prévio.',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Gostaria de agendar uma avaliação na Odonto Express Itabuna.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${CLINIC_INFO.phoneE164}?text=${text}`;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'lentes-ceramicas',
    title: 'Lentes Dentais & Laminados Cerâmicos',
    tag: 'Estética Digital',
    description:
      'Planejamento digital personalizado para alcançar harmonia, naturalidade e luminosidade sem excessos, valorizando a expressão do seu rosto.',
    highlight: 'Planejamento digital do sorriso',
    iconName: 'Sparkles',
  },
  {
    id: 'proteses-chairside',
    title: 'Próteses em Tempo Recorde',
    tag: 'Sistema Chairside',
    description:
      'Próteses fixas ou móveis e restaurações em cerâmica produzidas com tecnologia CAD/CAM — entregas ágeis, muitas vezes em sessão única ou em menos de 24 horas.',
    highlight: 'Agilidade sem abrir mão da precisão',
    iconName: 'Clock',
  },
  {
    id: 'implantes-guiados',
    title: 'Implantes & Cirurgia Guiada',
    tag: 'Reabilitação Oral',
    description:
      'Tratamentos com implantes e protocolos planejados em 3D. Possibilidade de técnica guiada minimamente invasiva, com mais conforto e recuperação tranquila.',
    highlight: 'Precisão e pós-operatório confortável',
    iconName: 'ShieldCheck',
  },
  {
    id: 'escaneamento-3d',
    title: 'Escaneamento Intraoral 3D',
    tag: 'Fluxo 100% Digital',
    description:
      'Substituímos moldagens desconfortáveis por captura óptica digital de alta definição, permitindo visualizar e planejar cada detalhe com exatidão.',
    highlight: 'Sem massinhas ou desconforto',
    iconName: 'ScanLine',
  },
  {
    id: 'sedacao-consciente',
    title: 'Atendimento com Sedação Consciente',
    tag: 'Conforto & Acolhimento',
    description:
      'Opção de sedação consciente para quem sente ansiedade ou receio de procedimentos odontológicos, garantindo uma experiência serena do início ao fim.',
    highlight: 'Cuidado tranquilo e humanizado',
    iconName: 'HeartHandshake',
  },
  {
    id: 'reabilitacao-oral',
    title: 'Reabilitação Oral Completa',
    tag: 'Saúde & Função',
    description:
      'Integração entre estética, mastigação equilibrada e saúde periodontal para devolver segurança ao sorrir e conforto no dia a dia.',
    highlight: 'Avaliação completa e individualizada',
    iconName: 'Smile',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Escaneamento 3D e Escuta Acolhedora',
    subtitle: 'Diagnóstico preciso sem desconforto',
    description:
      'Na primeira consulta, ouvimos seus objetivos com calma e realizamos o escaneamento intraoral digital em poucos minutos — sem moldes tradicionais.',
  },
  {
    step: '02',
    title: 'Planejamento Digital & Fresagem Chairside',
    subtitle: 'Tecnologia de ponta na própria clínica',
    description:
      'Seu sorriso é projetado digitalmente com precisão milimétrica. Lentes e peças cerâmicas podem ser confeccionadas no fluxo Chairside em tempo recorde.',
  },
  {
    step: '03',
    title: 'Entrega Express com Naturalidade',
    subtitle: 'Resultado previsível e duradouro',
    description:
      'Com adaptação precisa, conforto mastigatório e estética fiel ao seu rosto, você sai da clínica com confiança renovada e acompanhamento próximo.',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: 'Gostei do primeiro contato e da estrutura física da clínica.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote: 'Jenival e Dra Emilli são os melhores profissionais de Itabuna e região.',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote: 'A melhor em atendimento credibilidade, equipe top deixando seu sorriso em dias 🚀',
    source: 'Avaliação verificada no Google',
    rating: 5,
  },
];

export const CLINIC_DIFFERENTIALS = [
  {
    title: 'Sedação Consciente',
    description: 'Mais tranquilidade e bem-estar para pacientes com sensibilidade ou receio.',
  },
  {
    title: 'Acessibilidade Real',
    description: 'Estrutura preparada com banheiro acessível para cadeirantes no Centro de Itabuna.',
  },
  {
    title: 'Pagamentos Facilitados',
    description: 'Aceitamos cartões de crédito, débito e pagamento por aproximação (NFC).',
  },
  {
    title: 'Fluxo Digital Chairside',
    description: 'Agilidade clínica com tecnologia que reduz etapas e acelera entregas.',
  },
];
