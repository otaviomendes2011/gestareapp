import { Recipe } from '@/types';

export const recipes: Recipe[] = [
  // BREAKFAST
  {
    id: '1',
    title: 'Mingau de Aveia com Frutas',
    description: 'Rico em fibras e ferro, perfeito para começar o dia com energia',
    image: '/placeholder.svg',
    prepTime: '15 min',
    servings: 1,
    calories: 320,
    category: 'breakfast',
    journey: 'both',
    ingredients: [
      '3 colheres de aveia em flocos',
      '1 xícara de leite',
      '1 banana picada',
      'Mel a gosto',
      'Canela em pó'
    ],
    instructions: [
      'Cozinhe a aveia com o leite em fogo baixo',
      'Mexa constantemente por 5 minutos',
      'Transfira para uma tigela',
      'Adicione a banana, mel e canela'
    ],
    tags: ['fibras', 'energia', 'ferro']
  },
  {
    id: '2',
    title: 'Panqueca de Banana e Aveia',
    description: 'Sem açúcar adicionado, rica em potássio',
    image: '/placeholder.svg',
    prepTime: '20 min',
    servings: 2,
    calories: 280,
    category: 'breakfast',
    journey: 'both',
    ingredients: [
      '2 bananas maduras',
      '2 ovos',
      '4 colheres de aveia',
      'Pitada de canela'
    ],
    instructions: [
      'Amasse as bananas em uma tigela',
      'Adicione os ovos e misture bem',
      'Acrescente a aveia e a canela',
      'Despeje pequenas porções na frigideira antiaderente',
      'Doure dos dois lados'
    ],
    tags: ['sem açúcar', 'potássio', 'proteína']
  },
  {
    id: '3',
    title: 'Vitamina Verde Energizante',
    description: 'Rica em ácido fólico e vitaminas essenciais',
    image: '/placeholder.svg',
    prepTime: '5 min',
    servings: 1,
    calories: 180,
    category: 'breakfast',
    journey: 'pregnant',
    ingredients: [
      '1 xícara de espinafre',
      '1 banana',
      '1/2 abacate',
      '1 xícara de leite de amêndoas',
      '1 colher de mel'
    ],
    instructions: [
      'Coloque todos os ingredientes no liquidificador',
      'Bata até ficar homogêneo',
      'Sirva imediatamente'
    ],
    tags: ['ácido fólico', 'vitaminas', 'energia']
  },
  // LUNCH
  {
    id: '4',
    title: 'Salmão Grelhado com Legumes',
    description: 'Rico em ômega-3 para desenvolvimento cerebral do bebê',
    image: '/placeholder.svg',
    prepTime: '30 min',
    servings: 2,
    calories: 450,
    category: 'lunch',
    journey: 'pregnant',
    ingredients: [
      '2 filés de salmão',
      '2 xícaras de brócolis',
      '1 abobrinha',
      'Azeite de oliva',
      'Limão, sal e ervas'
    ],
    instructions: [
      'Tempere o salmão com limão, sal e ervas',
      'Grelhe em fogo médio por 4 minutos de cada lado',
      'Cozinhe os legumes no vapor',
      'Sirva com um fio de azeite'
    ],
    tags: ['ômega-3', 'proteína', 'vitaminas']
  },
  {
    id: '5',
    title: 'Bowl de Quinoa com Frango',
    description: 'Proteína completa para recuperação pós-parto',
    image: '/placeholder.svg',
    prepTime: '25 min',
    servings: 2,
    calories: 420,
    category: 'lunch',
    journey: 'postpartum',
    ingredients: [
      '1 xícara de quinoa cozida',
      '200g de frango grelhado desfiado',
      'Mix de folhas verdes',
      'Tomate cereja',
      'Molho de iogurte'
    ],
    instructions: [
      'Cozinhe a quinoa conforme instruções',
      'Grelhe e desfie o frango',
      'Monte o bowl com a base de folhas',
      'Adicione a quinoa e o frango',
      'Finalize com o molho'
    ],
    tags: ['proteína', 'energia', 'recuperação']
  },
  {
    id: '6',
    title: 'Wrap de Atum com Abacate',
    description: 'Rápido e nutritivo para mães ocupadas',
    image: '/placeholder.svg',
    prepTime: '10 min',
    servings: 1,
    calories: 380,
    category: 'lunch',
    journey: 'postpartum',
    ingredients: [
      '1 wrap integral',
      '1 lata de atum em água',
      '1/2 abacate',
      'Folhas de alface',
      'Tomate'
    ],
    instructions: [
      'Escorra o atum e misture com abacate amassado',
      'Espalhe sobre o wrap',
      'Adicione alface e tomate',
      'Enrole e sirva'
    ],
    tags: ['rápido', 'proteína', 'prático']
  },
  // DINNER
  {
    id: '7',
    title: 'Caldo de Legumes com Frango',
    description: 'Reconfortante e fácil de digerir',
    image: '/placeholder.svg',
    prepTime: '40 min',
    servings: 4,
    calories: 280,
    category: 'dinner',
    journey: 'both',
    ingredients: [
      '500g de peito de frango',
      '2 cenouras',
      '2 batatas',
      'Salsão, cebola, alho',
      'Temperos naturais'
    ],
    instructions: [
      'Cozinhe o frango em água temperada',
      'Adicione os legumes picados',
      'Deixe cozinhar por 30 minutos',
      'Desfie o frango e sirva'
    ],
    tags: ['digestão', 'hidratação', 'conforto']
  },
  {
    id: '8',
    title: 'Omelete de Espinafre',
    description: 'Rico em ferro e proteína para a noite',
    image: '/placeholder.svg',
    prepTime: '15 min',
    servings: 1,
    calories: 250,
    category: 'dinner',
    journey: 'both',
    ingredients: [
      '3 ovos',
      '1 xícara de espinafre',
      'Queijo cottage',
      'Sal e pimenta'
    ],
    instructions: [
      'Bata os ovos com sal e pimenta',
      'Refogue o espinafre rapidamente',
      'Despeje os ovos na frigideira',
      'Adicione o espinafre e o queijo',
      'Dobre e sirva'
    ],
    tags: ['ferro', 'proteína', 'leve']
  },
  // SNACKS
  {
    id: '9',
    title: 'Mix de Castanhas e Frutas Secas',
    description: 'Energia rápida e gorduras boas',
    image: '/placeholder.svg',
    prepTime: '2 min',
    servings: 1,
    calories: 200,
    category: 'snack',
    journey: 'both',
    ingredients: [
      'Castanhas do Pará',
      'Amêndoas',
      'Nozes',
      'Damasco seco',
      'Uvas passas'
    ],
    instructions: [
      'Misture todos os ingredientes',
      'Porção ideal: 1 punhado'
    ],
    tags: ['energia', 'selênio', 'prático']
  },
  {
    id: '10',
    title: 'Iogurte com Granola Caseira',
    description: 'Probióticos para saúde intestinal',
    image: '/placeholder.svg',
    prepTime: '5 min',
    servings: 1,
    calories: 220,
    category: 'snack',
    journey: 'both',
    ingredients: [
      '1 pote de iogurte natural',
      '3 colheres de granola sem açúcar',
      'Frutas vermelhas'
    ],
    instructions: [
      'Coloque o iogurte em uma tigela',
      'Adicione a granola e as frutas'
    ],
    tags: ['probióticos', 'cálcio', 'fibras']
  },
  // CRAVINGS (Desejos saudáveis)
  {
    id: '11',
    title: 'Mousse de Chocolate com Abacate',
    description: 'Satisfaz o desejo de chocolate de forma saudável',
    image: '/placeholder.svg',
    prepTime: '10 min',
    servings: 2,
    calories: 180,
    category: 'craving',
    journey: 'pregnant',
    ingredients: [
      '1 abacate maduro',
      '2 colheres de cacau em pó',
      '2 colheres de mel',
      'Essência de baunilha'
    ],
    instructions: [
      'Bata o abacate até ficar cremoso',
      'Adicione o cacau e o mel',
      'Misture a baunilha',
      'Leve à geladeira por 30 minutos'
    ],
    tags: ['chocolate', 'saudável', 'sem açúcar']
  },
  {
    id: '12',
    title: 'Banana Congelada com Chocolate',
    description: 'Sorvete saudável para dias quentes',
    image: '/placeholder.svg',
    prepTime: '5 min + congelamento',
    servings: 2,
    calories: 150,
    category: 'craving',
    journey: 'pregnant',
    ingredients: [
      '2 bananas',
      'Chocolate 70% derretido',
      'Castanhas trituradas'
    ],
    instructions: [
      'Espete as bananas em palitos',
      'Mergulhe no chocolate',
      'Cubra com castanhas',
      'Congele por 2 horas'
    ],
    tags: ['sorvete', 'saudável', 'doce']
  },
  {
    id: '13',
    title: 'Pudim de Chia com Manga',
    description: 'Cremoso e rico em ômega-3',
    image: '/placeholder.svg',
    prepTime: '5 min + descanso',
    servings: 1,
    calories: 200,
    category: 'craving',
    journey: 'both',
    ingredients: [
      '3 colheres de chia',
      '1 xícara de leite de coco',
      '1/2 manga picada',
      'Mel a gosto'
    ],
    instructions: [
      'Misture a chia com o leite',
      'Deixe na geladeira por 4 horas',
      'Sirva com manga e mel'
    ],
    tags: ['ômega-3', 'fibras', 'cremoso']
  },
  {
    id: '14',
    title: 'Brownie Fit de Batata Doce',
    description: 'Satisfaz vontade de doce sem culpa',
    image: '/placeholder.svg',
    prepTime: '35 min',
    servings: 8,
    calories: 120,
    category: 'craving',
    journey: 'both',
    ingredients: [
      '1 batata doce média cozida',
      '3 colheres de cacau',
      '2 ovos',
      '3 colheres de mel',
      '1/2 xícara de aveia'
    ],
    instructions: [
      'Amasse a batata doce',
      'Misture todos os ingredientes',
      'Despeje em forma untada',
      'Asse a 180°C por 25 minutos'
    ],
    tags: ['brownie', 'fit', 'sem farinha']
  },
  // DESSERTS
  {
    id: '15',
    title: 'Sorvete de Banana',
    description: 'Apenas um ingrediente - pura banana!',
    image: '/placeholder.svg',
    prepTime: '5 min',
    servings: 2,
    calories: 100,
    category: 'dessert',
    journey: 'both',
    ingredients: [
      '3 bananas congeladas'
    ],
    instructions: [
      'Bata as bananas congeladas no processador',
      'Bata até ficar cremoso como sorvete',
      'Sirva imediatamente ou congele'
    ],
    tags: ['1 ingrediente', 'saudável', 'fácil']
  },
  {
    id: '16',
    title: 'Bolinho de Maçã e Canela',
    description: 'Quentinho e reconfortante',
    image: '/placeholder.svg',
    prepTime: '30 min',
    servings: 6,
    calories: 140,
    category: 'dessert',
    journey: 'both',
    ingredients: [
      '2 maçãs raladas',
      '1 xícara de aveia',
      '2 ovos',
      'Canela a gosto',
      '2 colheres de mel'
    ],
    instructions: [
      'Misture todos os ingredientes',
      'Distribua em forminhas',
      'Asse a 180°C por 20 minutos'
    ],
    tags: ['quentinho', 'fibras', 'reconfortante']
  }
];

export const getRecipesByCategory = (category: Recipe['category']) => 
  recipes.filter(r => r.category === category);

export const getRecipesByJourney = (journey: 'pregnant' | 'postpartum') =>
  recipes.filter(r => r.journey === journey || r.journey === 'both');

export const getCravingRecipes = () => 
  recipes.filter(r => r.category === 'craving' || r.category === 'dessert');
