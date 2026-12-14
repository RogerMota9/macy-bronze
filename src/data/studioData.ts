export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  name: 'Macy bronze',
  segment: 'Bronzeamento & Estética',
  address: 'R. João Marques, n70, Maracanaú, CE, 61914-335',
  addressSeparated: 'R. João Marques, n70 · Maracanaú, CE · 61914-335',
  cityState: 'Maracanaú, CE',
  phoneDisplay: '(85) 99927-9017',
  phoneHref: 'tel:+5585999279017',
  whatsappNumber: '5585999279017',
  whatsappHref: 'https://wa.me/5585999279017',
  email: 'maciellydias@gmail.com',
  emailHref: 'mailto:maciellydias@gmail.com',
  facebookHref: 'https://www.facebook.com/624446177411214',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Macy%20bronze%2C%20R.%20Jo%C3%A3o%20Marques%2C%20n70%2C%20Maracana%C3%BA%2C%2061914-335&output=embed',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Macy%20bronze%2C%20R.%20Jo%C3%A3o%20Marques%2C%20n70%2C%20Maracana%C3%BA%2C%2061914-335',
} as const;

export const STUDIO_IMAGES = {
  heroTerrace: '/src/assets/images/hero_tanning_terrace_1797253955364.jpg',
  aboutReception: '/src/assets/images/about_studio_reception_1797253958740.jpg',
  finalCtaBackdrop: '/src/assets/images/service_natural_tan_1797253957076.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'bronzeamento-natural',
    number: '01',
    category: 'Ao sol',
    title: 'Bronzeamento natural',
    description:
      'Sessões ao sol com montagem personalizada para conquistar uma marquinha definida e tom uniforme.',
    image: '/src/assets/images/service_natural_tan_1797253957076.jpg',
    alt: 'Pele bronzeada iluminada pelo sol com tom dourado natural',
  },
  {
    id: 'bronzeamento-em-cabine',
    number: '02',
    category: 'Cabine',
    title: 'Bronzeamento em cabine',
    description:
      'Bronzeamento em ambiente controlado para manter o tom dourado com praticidade em qualquer época.',
    image: '/src/assets/images/service_booth_tan_1797253957044.jpg',
    alt: 'Cabine moderna de bronzeamento em estúdio acolhedor',
  },
  {
    id: 'bronzeamento-a-jato',
    number: '03',
    category: 'Sem sol',
    title: 'Bronzeamento a jato',
    description:
      'Aplicação uniforme de loção bronzeadora sem exposição solar, ideal para resultado rápido e natural.',
    image: '/src/assets/images/service_spray_tan_1797253957099.jpg',
    alt: 'Frascos de loção bronzeadora ao sol sobre superfície de pedra natural',
  },
  {
    id: 'preparacao-e-hidratacao',
    number: '04',
    category: 'Pós-bronze',
    title: 'Preparação e hidratação da pele',
    description:
      'Esfoliação, banho de lua e hidratação pós-bronze para cuidar da pele e prolongar o resultado.',
    image: '/src/assets/images/service_hydration_skin_1797253956706.jpg',
    alt: 'Hidratação pós-bronze com sérum e creme hidratante na pele',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Agende seu horário',
    description:
      'Entre em contato pelo WhatsApp, telefone ou e-mail para reservar o dia e o horário do seu bronze.',
  },
  {
    number: '02',
    title: 'Escolha o seu bronze',
    description:
      'Indicamos a melhor opção entre bronzeamento natural, em cabine ou a jato de acordo com a sua pele.',
  },
  {
    number: '03',
    title: 'Realce e cuide da pele',
    description:
      'Finalize com hidratação e orientações pós-bronze para manter a pele macia e o tom uniforme.',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Atendimento personalizado',
    description:
      'Avaliamos seu tipo de pele e preferência de marquinha para indicar o protocolo de bronzeamento ideal.',
  },
  {
    number: '02',
    title: 'Opções para cada momento',
    description:
      'Bronzeamento natural, em cabine, a jato e preparação da pele para você escolher conforme a sua rotina.',
  },
  {
    number: '03',
    title: 'Conveniência em Maracanaú',
    description:
      'Localizada na R. João Marques, n70, com ambiente preparado para oferecer conforto durante toda a sessão.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como falar com Macy bronze?',
    answer:
      'Você pode falar com a gente por WhatsApp, telefone (85) 99927-9017 ou e-mail maciellydias@gmail.com. Respondemos o mais rápido possível.',
  },
  {
    question: 'Onde fica Macy bronze?',
    answer: 'Estamos em R. João Marques, n70 · Maracanaú, CE · 61914-335.',
  },
  {
    question: 'Vocês atendem em Maracanaú?',
    answer:
      'Sim. Estamos em Maracanaú, CE. Entre em contato pelo WhatsApp para confirmar horários disponíveis.',
  },
  {
    question: 'Como pedir um orçamento ou agendar meu bronze?',
    answer:
      'É só mandar uma mensagem pelo WhatsApp ou ligar informando qual tipo de bronzeamento você procura.',
  },
];

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const;
