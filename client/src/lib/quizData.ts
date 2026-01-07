export interface QuizQuestion {
  id: number;
  phase: 'diagnosis' | 'objectives';
  question: string;
  subtitle?: string;
  type: 'binary' | 'multiple' | 'visual';
  options: QuizOption[];
  progressPercent: number;
}

export interface QuizOption {
  id: string;
  label: string;
  emoji?: string;
  icon?: string;
  image?: string;
  description?: string;
  value: string;
}

export type UserAnswers = {
  [key: string]: string | string[];
}

export interface QuizResult {
  profile: string;
  profileDescription: string;
  mainChallenge: string;
  solution: string;
  recommendations: string[];
  relevantTransformations: Transformation[];
}

export interface Transformation {
  id: string;
  name: string;
  age: string;
  beforeImage: string;
  afterImage: string;
  beforeDescription: string;
  afterDescription: string;
  duration: string;
  profile: string;
  results: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    phase: 'diagnosis',
    question: 'Qual é o seu sexo?',
    subtitle: 'Escolha a opção abaixo.',
    type: 'binary',
    options: [
      { id: 'male', label: 'Homem', value: 'male' },
      { id: 'female', label: 'Mulher', value: 'female' },
    ],
    progressPercent: 11,
  },
  {
    id: 2,
    phase: 'diagnosis',
    question: 'Como é seu físico atualmente?',
    subtitle: 'Selecione a opção que melhor descreve você.',
    type: 'visual',
    options: [
      {
        id: 'very_thin',
        label: 'Muito Magro',
        description: 'Muito magro, dificuldade em ganhar peso',
        value: 'very_thin',
      },
      {
        id: 'thin',
        label: 'Magro',
        description: 'Magro, sem muita definição',
        value: 'thin',
      },
      {
        id: 'false_thin',
        label: 'Falso Magro',
        description: 'Magro na aparência, mas com gordura localizada',
        value: 'false_thin',
      },
      {
        id: 'overweight',
        label: 'Sobrepeso',
        description: 'Acima do peso, com gordura distribuída',
        value: 'overweight',
      },
      {
        id: 'obese',
        label: 'Obeso',
        description: 'Significativamente acima do peso',
        value: 'obese',
      },
      {
        id: 'healthy_physique',
        label: '✅ Tudo bem',
        description: 'Estou satisfeito com meu físico',
        value: 'healthy_physique',
      },
    ],
    progressPercent: 22,
  },
  {
    id: 3,
    phase: 'diagnosis',
    question: 'Qual é a sua faixa etária?',
    subtitle: 'Selecione uma das opções para continuar.',
    type: 'multiple',
    options: [
      { id: 'age_20_29', label: '20 - 29 Anos', value: 'age_20_29' },
      { id: 'age_30_39', label: '30 - 39 Anos', value: 'age_30_39' },
      { id: 'age_40_49', label: '40 - 49 Anos', value: 'age_40_49' },
      { id: 'age_50_plus', label: '50 - 65+ Anos', value: 'age_50_plus' },
    ],
    progressPercent: 33,
  },
  {
    id: 4,
    phase: 'objectives',
    question: 'Qual é o seu objetivo principal?',
    subtitle: 'Escolha a opção abaixo.',
    type: 'multiple',
    options: [
      {
        id: 'gain_muscle',
        label: '💪 Ganhar massa muscular',
        emoji: '💪',
        value: 'gain_muscle',
      },
      {
        id: 'lose_fat',
        label: '🔥 Perder gordura',
        emoji: '🔥',
        value: 'lose_fat',
      },
      {
        id: 'improve_performance',
        label: '⚡ Melhorar performance',
        emoji: '⚡',
        value: 'improve_performance',
      },
      {
        id: 'get_stronger',
        label: '🏋️ Ficar mais forte',
        emoji: '🏋️',
        value: 'get_stronger',
      },
      {
        id: 'optimize_results',
        label: '✨ Otimizar resultados',
        emoji: '✨',
        value: 'optimize_results',
      },
    ],
    progressPercent: 44,
  },
  {
    id: 5,
    phase: 'objectives',
    question: 'Qual é o seu maior desafio atualmente?',
    subtitle: 'Selecione a opção que mais se aplica a você.',
    type: 'multiple',
    options: [
      {
        id: 'no_results',
        label: '😔 Não vejo resultados mesmo treinando',
        emoji: '😔',
        value: 'no_results',
      },
      {
        id: 'lack_motivation',
        label: '😑 Falta motivação e constância',
        emoji: '😑',
        value: 'lack_motivation',
      },
      {
        id: 'no_plan',
        label: '🤪 Me sinto perdido, sem plano claro',
        emoji: '🤪',
        value: 'no_plan',
      },
      {
        id: 'injuries',
        label: '😰 Dores/lesões me impedem',
        emoji: '😰',
        value: 'injuries',
      },
      {
        id: 'no_challenges',
        label: '✅ Tudo bem, sem desafios específicos',
        emoji: '✅',
        value: 'no_challenges',
      },
    ],
    progressPercent: 56,
  },
  {
    id: 6,
    phase: 'objectives',
    question: 'Você já ouviu falar em Protocolo RaonyPro?',
    subtitle: 'Selecione uma das opções para continuar.',
    type: 'multiple',
    options: [
      {
        id: 'know_well',
        label: '😍 Sério? Quero aprender como!',
        emoji: '😍',
        value: 'know_well',
      },
      {
        id: 'know_little',
        label: '🧐 Já ouvi falar, mas não sei como fazer',
        emoji: '🧐',
        value: 'know_little',
      },
      {
        id: 'dont_know',
        label: '🤓 Não sabia, mas faz sentido!',
        emoji: '🤓',
        value: 'dont_know',
      },
      {
        id: 'not_interested',
        label: '✅ Não me interessa no momento',
        emoji: '✅',
        value: 'not_interested',
      },
    ],
    progressPercent: 67,
  },
  {
    id: 7,
    phase: 'objectives',
    question: 'Qual é o seu corpo ideal?',
    subtitle: 'Selecione a opção que representa seu objetivo.',
    type: 'visual',
    options: [
      {
        id: 'bodybuilder',
        label: 'Musculoso',
        description: 'Muito musculoso e definido',
        value: 'bodybuilder',
      },
      {
        id: 'athlete',
        label: 'Atleta',
        description: 'Atlético, funcional e natural',
        value: 'athlete',
      },
      {
        id: 'lean',
        label: 'Magro Definido',
        description: 'Magro com definição muscular',
        value: 'lean',
      },
      {
        id: 'maintain_current',
        label: '✅ Manter como estou',
        description: 'Já estou satisfeito com meu corpo',
        value: 'maintain_current',
      },
    ],
    progressPercent: 78,
  },
  {
    id: 8,
    phase: 'objectives',
    question: 'Qual é o seu nível de experiência com treinos?',
    subtitle: 'Selecione uma das opções.',
    type: 'multiple',
    options: [
      {
        id: 'beginner',
        label: 'Iniciante',
        description: 'Nunca treinei sério',
        value: 'beginner',
      },
      {
        id: 'intermediate',
        label: 'Intermediário',
        description: 'Treino há alguns meses',
        value: 'intermediate',
      },
      {
        id: 'advanced',
        label: 'Avançado',
        description: 'Treino há anos, mas sem resultados',
        value: 'advanced',
      },
      {
        id: 'advanced_healthy',
        label: 'Avançado & Saudável',
        description: 'Treino há anos com bons resultados',
        value: 'advanced_healthy',
      },
    ],
    progressPercent: 89,
  },
  {
    id: 9,
    phase: 'objectives',
    question: 'Você está realmente comprometido em mudar?',
    subtitle: 'Escolha a opção que melhor descreve seu momento.',
    type: 'multiple',
    options: [
      {
        id: 'very_committed',
        label: '🔥 Sim! Estou determinado(a)',
        emoji: '🔥',
        value: 'very_committed',
      },
      {
        id: 'somewhat_committed',
        label: '😐 Talvez, depende do resultado',
        emoji: '😐',
        value: 'somewhat_committed',
      },
      {
        id: 'curious',
        label: '🤔 Só estou curioso(a)',
        emoji: '🤔',
        value: 'curious',
      },
    ],
    progressPercent: 100,
  },
];

export const transformations: Transformation[] = [
  {
    id: 'william_1',
    name: 'William',
    age: '32 anos',
    beforeImage: '/images/transformation-william-before.jpg',
    afterImage: '/images/transformation-william-after.jpg',
    beforeDescription: 'Falso magro, com gordura localizada na barriga',
    afterDescription: 'Definido, com massa muscular e metabolismo acelerado',
    duration: '12 semanas',
    profile: 'false_thin',
    results: ['Perdeu 8kg de gordura', 'Ganhou 4kg de massa muscular', 'Energia aumentou 300%'],
  },
  {
    id: 'morgana_1',
    name: 'Morgana',
    age: '28 anos',
    beforeImage: '/images/transformation-morgana-before.jpg',
    afterImage: '/images/transformation-morgana-after.jpg',
    beforeDescription: 'Sobrepeso, com dificuldade em emagrecer',
    afterDescription: 'Definida, autoconfiante e empoderada',
    duration: '16 semanas',
    profile: 'overweight',
    results: ['Perdeu 12kg', 'Autoestima recuperada', 'Hábitos saudáveis consolidados'],
  },
  {
    id: 'carlos_1',
    name: 'Carlos',
    age: '45 anos',
    beforeImage: '/images/transformation-carlos-before.jpg',
    afterImage: '/images/transformation-carlos-after.jpg',
    beforeDescription: 'Sedentário, com pouca energia durante o dia',
    afterDescription: 'Ativo, com energia renovada e disposição',
    duration: '8 semanas',
    profile: 'overweight',
    results: ['Recuperou energia', 'Melhorou qualidade de sono', 'Voltou a se sentir jovem'],
  },
  {
    id: 'ana_1',
    name: 'Ana',
    age: '35 anos',
    beforeImage: '/images/transformation-ana-before.jpg',
    afterImage: '/images/transformation-ana-after.jpg',
    beforeDescription: 'Magra mas sem definição, fraca',
    afterDescription: 'Forte, definida e confiante',
    duration: '12 semanas',
    profile: 'thin',
    results: ['Ganhou 3kg de massa muscular', 'Ficou muito mais forte', 'Confiança aumentou'],
  },
];

export const profileResults: { [key: string]: QuizResult } = {
  // Perfil para usuários saudáveis/avançados
  advanced_healthy_optimize_results: {
    profile: 'Atleta Avançado - Otimização de Resultados',
    profileDescription:
      'Você já está em excelente forma e treina há muito tempo. Seu objetivo agora é otimizar ainda mais seus resultados e alcançar o próximo nível de performance.',
    mainChallenge:
      'Você já domina o básico. Agora precisa de estratégias avançadas para continuar progredindo e evitar platôs.',
    solution:
      'O Protocolo RaonyPro Avançado foi desenhado para atletas que já têm base sólida e querem maximizar ganhos de força e performance.',
    recommendations: [
      'Treino avançado com periodização estratégica',
      'Protocolo de progressão de 12 semanas',
      'Estratégias de recuperação e prevenção de lesões',
      'Nutrição otimizada para performance máxima',
      'Acesso vitalício ao material',
      'Atualizações gratuitas do protocolo',
      'Suporte via comunidade exclusiva de atletas',
      'Garantia de 7 dias ou seu dinheiro de volta',
    ],
    relevantTransformations: [transformations[3], transformations[0]],
  },
  false_thin_gain_muscle: {
    profile: 'Falso Magro com Resistência Metabólica',
    profileDescription:
      'Você tem dificuldade em ganhar massa muscular nos braços, mas acumula gordura na barriga. Isso acontece porque treinos genéricos aumentam seu cortisol.',
    mainChallenge:
      'Seu metabolismo está desregulado. Você não precisa de mais cardio, você precisa de Tensão Mecânica Controlada.',
    solution:
      'O Protocolo RaonyPro Hipertrofia Tensional foi desenhado para proteger suas articulações e focar 100% em densidade muscular.',
    recommendations: [
      'Treino personalizado para seu arquétipo metabólico',
      'Protocolo de progressão de 12 semanas',
      'Estratégias de prevenção de lesões',
      'Guia de nutrição adaptado ao seu perfil',
      'Acesso vitalício ao material',
      'Atualizações gratuitas do protocolo',
      'Suporte via comunidade exclusiva',
      'Garantia de 7 dias ou seu dinheiro de volta',
    ],
    relevantTransformations: [transformations[0], transformations[3]],
  },
  overweight_lose_fat: {
    profile: 'Sobrepeso com Metabolismo Lento',
    profileDescription:
      'Você carrega peso extra e seu metabolismo está desacelerado. A boa notícia é que com o protocolo certo, você pode transformar seu corpo em 12 semanas.',
    mainChallenge:
      'Seu corpo está em modo de economia de energia. Você precisa reativar seu metabolismo com treinos inteligentes.',
    solution:
      'O Protocolo RaonyPro Metabolismo Acelerado foi desenhado para queimar gordura e acelerar seu metabolismo de forma segura.',
    recommendations: [
      'Treino personalizado para ativar metabolismo',
      'Protocolo de 12 semanas com progressão garantida',
      'Nutrição estratégica para queimar gordura',
      'Exercícios que preservam massa muscular',
      'Acesso a comunidade de suporte',
      'Atualizações gratuitas',
      'Garantia de resultados ou dinheiro de volta',
    ],
    relevantTransformations: [transformations[1], transformations[2]],
  },
  thin_gain_muscle: {
    profile: 'Magro com Dificuldade de Ganho Muscular',
    profileDescription:
      'Você é naturalmente magro e tem dificuldade em ganhar massa muscular. Seu corpo precisa de um estímulo muito específico para crescer.',
    mainChallenge:
      'Você precisa de mais volume de treino e nutrição estratégica. Treinos genéricos não funcionam para seu tipo de corpo.',
    solution:
      'O Protocolo RaonyPro Ganho Muscular foi desenhado especificamente para ectomorfos que querem ficar grandes e fortes.',
    recommendations: [
      'Treino de hipertrofia otimizado para ectomorfos',
      'Protocolo de progressão de 12 semanas',
      'Guia de nutrição com cálculo de calorias',
      'Suplementação estratégica',
      'Acesso vitalício ao material',
      'Comunidade exclusiva de suporte',
      'Garantia de 7 dias ou seu dinheiro de volta',
    ],
    relevantTransformations: [transformations[3], transformations[0]],
  },
};

export function getResultProfile(answers: UserAnswers): QuizResult {
  // Detectar perfil avançado/saudável
  const experience = answers.experience || 'beginner';
  const challenge = answers.challenge || 'no_results';
  const objective = answers.objective || 'gain_muscle';
  const physique = answers.physique || 'false_thin';

  // Se o usuário é avançado e saudável (sem desafios específicos)
  if (experience === 'advanced_healthy' && challenge === 'no_challenges') {
    return profileResults['advanced_healthy_optimize_results'];
  }

  // Se o usuário selecionou "tudo bem" em desafios
  if (challenge === 'no_challenges') {
    return {
      profile: 'Otimizador de Performance',
      profileDescription:
        'Você está em boas condições e busca otimizar ainda mais seus resultados. O Protocolo RaonyPro pode ajudar a levar seu treinamento para o próximo nível.',
      mainChallenge:
        'Você já tem uma base sólida. Agora precisa de estratégias avançadas para continuar evoluindo.',
      solution:
        'O Protocolo RaonyPro Otimização foi desenhado para pessoas que já estão bem e querem maximizar seus ganhos.',
      recommendations: [
        'Treino otimizado para progressão contínua',
        'Protocolo de 12 semanas com foco em performance',
        'Estratégias avançadas de periodização',
        'Nutrição estratégica para máxima performance',
        'Acesso vitalício ao material',
        'Atualizações gratuitas do protocolo',
        'Suporte via comunidade exclusiva',
        'Garantia de 7 dias ou seu dinheiro de volta',
      ],
      relevantTransformations: transformations,
    };
  }

  const key = `${physique}_${objective}`;

  return (
    profileResults[key] || {
      profile: 'Atleta Híbrido Personalizado',
      profileDescription: 'Baseado em suas respostas, você é um candidato perfeito para o Protocolo RaonyPro.',
      mainChallenge: 'Você precisa de um plano estruturado e personalizado.',
      solution: 'O Protocolo RaonyPro foi desenhado para transformar seu corpo em 12 semanas.',
      recommendations: [
        'Treino personalizado',
        'Protocolo de 12 semanas',
        'Nutrição estratégica',
        'Suporte comunitário',
        'Garantia de 7 dias',
      ],
      relevantTransformations: transformations,
    }
  );
}

export const loadingMessages = [
  'Analisando seu perfil metabólico...',
  'Comparando com base de dados de 2.000+ alunos...',
  'Calculando estratégia de prevenção de lesão...',
  'Gerando Protocolo Personalizado...',
];

export const offerData = {
  consultoriaPresencial: 'R$ 350,00/mês',
  consultoriaOnline: 'R$ 150,00/mês',
  protocoloRaonyPro: 'R$ 67,90',
  paymentType: 'pagamento único',
};
