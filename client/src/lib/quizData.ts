export interface QuizQuestion {
  id: number;
  phase: 'demographic' | 'symptom' | 'diagnosis' | 'dream';
  question: string;
  type: 'single' | 'multiple';
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface QuizResult {
  profileType: 'falso-magro' | 'resistente' | 'iniciante-perdido';
  headline: string;
  explanation: string;
  solution: string;
  testimonials: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    phase: 'demographic',
    question: 'Qual é o seu sexo biológico?',
    type: 'single',
    options: [
      { id: 'male', label: 'Masculino', value: 'male', icon: '♂' },
      { id: 'female', label: 'Feminino', value: 'female', icon: '♀' }
    ]
  },
  {
    id: 2,
    phase: 'demographic',
    question: 'Qual é a sua faixa etária?',
    type: 'single',
    options: [
      { id: 'age-18-25', label: '18-25 anos', value: '18-25' },
      { id: 'age-26-35', label: '26-35 anos', value: '26-35' },
      { id: 'age-36-45', label: '36-45 anos', value: '36-45' },
      { id: 'age-46-plus', label: '46+ anos', value: '46+' }
    ]
  },
  {
    id: 3,
    phase: 'symptom',
    question: 'Onde você sente mais dificuldade em ver resultados?',
    type: 'multiple',
    options: [
      { id: 'belly', label: 'Barriga/Abdômen', value: 'belly' },
      { id: 'arms', label: 'Braços finos', value: 'arms' },
      { id: 'legs', label: 'Pernas/Coxas', value: 'legs' },
      { id: 'chest', label: 'Peito/Tórax', value: 'chest' },
      { id: 'energy', label: 'Falta de energia geral', value: 'energy' }
    ]
  },
  {
    id: 4,
    phase: 'diagnosis',
    question: 'Você sente dores articulares após o treino?',
    type: 'single',
    options: [
      { id: 'pain-yes-frequent', label: 'Sim, frequentemente', value: 'frequent' },
      { id: 'pain-yes-sometimes', label: 'Sim, às vezes', value: 'sometimes' },
      { id: 'pain-rarely', label: 'Raramente', value: 'rarely' },
      { id: 'pain-no', label: 'Não sinto dores', value: 'no' }
    ]
  },
  {
    id: 5,
    phase: 'diagnosis',
    question: 'Como está sua energia durante o dia?',
    type: 'single',
    options: [
      { id: 'energy-crash', label: 'Sinto queda de energia à tarde (15h)', value: 'afternoon-crash' },
      { id: 'energy-morning', label: 'Só tenho energia pela manhã', value: 'morning-only' },
      { id: 'energy-consistent', label: 'Energia consistente o dia todo', value: 'consistent' },
      { id: 'energy-low', label: 'Sempre cansado(a)', value: 'always-tired' }
    ]
  },
  {
    id: 6,
    phase: 'diagnosis',
    question: 'Qual é a sua experiência com treinos?',
    type: 'single',
    options: [
      { id: 'exp-never', label: 'Nunca treinei sério', value: 'beginner' },
      { id: 'exp-inconsistent', label: 'Já tentei várias vezes, mas não consigo manter', value: 'inconsistent' },
      { id: 'exp-regular', label: 'Treino há mais de 6 meses', value: 'regular' },
      { id: 'exp-advanced', label: 'Treino há anos, mas sem resultados', value: 'plateau' }
    ]
  },
  {
    id: 7,
    phase: 'diagnosis',
    question: 'Qual é o seu maior obstáculo?',
    type: 'single',
    options: [
      { id: 'obstacle-time', label: 'Falta de tempo', value: 'time' },
      { id: 'obstacle-motivation', label: 'Falta de motivação/disciplina', value: 'motivation' },
      { id: 'obstacle-results', label: 'Não vejo resultados mesmo treinando', value: 'no-results' },
      { id: 'obstacle-pain', label: 'Dores/lesões me impedem', value: 'pain' }
    ]
  },
  {
    id: 8,
    phase: 'dream',
    question: 'Em 12 semanas, o que te deixaria mais feliz?',
    type: 'single',
    options: [
      { id: 'goal-lose', label: 'Perder 5-10kg de gordura', value: 'fat-loss' },
      { id: 'goal-abs', label: 'Definir abdômen visível', value: 'abs-definition' },
      { id: 'goal-muscle', label: 'Ganhar massa muscular nos braços/peito', value: 'muscle-gain' },
      { id: 'goal-athletic', label: 'Corpo atlético e funcional', value: 'athletic' }
    ]
  }
];

export function calculateResult(answers: Record<number, string | string[]>): QuizResult {
  const symptoms = answers[3] as string[];
  const hasBellyIssue = symptoms?.includes('belly');
  const hasArmIssue = symptoms?.includes('arms');
  const hasEnergyIssue = symptoms?.includes('energy');
  const painLevel = answers[4] as string;
  const hasJointPain = painLevel === 'frequent' || painLevel === 'sometimes';
  const energyPattern = answers[5] as string;
  const hasMetabolicIssue = energyPattern === 'afternoon-crash' || energyPattern === 'always-tired';
  const experience = answers[6] as string;
  const isExperiencedButStuck = experience === 'plateau' || experience === 'regular';
  const obstacle = answers[7] as string;
  const hasNoResults = obstacle === 'no-results';

  if (hasBellyIssue && hasArmIssue && hasMetabolicIssue) {
    return {
      profileType: 'falso-magro',
      headline: 'Seu Perfil: Falso Magro com Resistência Metabólica',
      explanation: 'Baseado nas suas respostas, você tem dificuldade em ganhar massa nos braços, mas acumula gordura na barriga. Isso acontece porque treinos genéricos de academia aumentam seu cortisol. Você não precisa de mais cardio, você precisa de Tensão Mecânica Controlada.',
      solution: 'Para o seu perfil (Falso Magro), o Protocolo ideal é o RaonyPro Hipertrofia Tensional. Ele foi desenhado para proteger suas articulações (que você citou que doem) e focar 100% em densidade muscular.',
      testimonials: ['transformation-1.webp', 'transformation-2.webp']
    };
  }

  if (isExperiencedButStuck && hasNoResults && hasJointPain) {
    return {
      profileType: 'resistente',
      headline: 'Seu Perfil: Resistente aos Treinos Tradicionais',
      explanation: 'Você já treina há tempo, mas seu corpo parou de responder. Isso acontece porque você está sobrecarregando as mesmas articulações sem variar o estímulo. Seu sistema nervoso se adaptou e agora você só acumula fadiga, não músculo.',
      solution: 'O Protocolo RaonyPro Periodização Inteligente foi criado exatamente para quebrar esse platô. Ele usa variação de estímulos e recuperação estratégica para reativar o crescimento muscular.',
      testimonials: ['transformation-2.webp', 'transformation-3.webp']
    };
  }

  return {
    profileType: 'iniciante-perdido',
    headline: 'Seu Perfil: Iniciante com Potencial Inexplorado',
    explanation: 'Você ainda não encontrou o método certo para o seu corpo. A boa notícia? Seu corpo está pronto para responder rapidamente quando receber o estímulo correto. O problema não é você, é o método genérico que tentou usar.',
    solution: 'O Protocolo RaonyPro Base Sólida foi desenvolvido para iniciantes que querem resultados rápidos sem perder tempo com treinos ineficientes. Ele constrói força, músculo e confiança desde a primeira semana.',
    testimonials: ['transformation-1.webp', 'transformation-3.webp']
  };
}

export const loadingMessages = [
  'Analisando sua biometria...',
  'Comparando com base de dados de 2.000 alunos...',
  'Calculando estratégia de prevenção de lesão...',
  'Gerando Protocolo Personalizado...'
];

export const offerData = {
  consultoriaPresencial: 'R$ 350,00/mês',
  consultoriaOnline: 'R$ 150,00/mês',
  protocoloRaonyPro: 'R$ 67,90',
  paymentType: 'pagamento único'
};
