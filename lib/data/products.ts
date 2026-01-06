import { Product } from '../types';

export const products: Product[] = [
  // ============ LES CAFÉS ============
  {
    id: 'espresso',
    slug: 'espresso',
    name: 'Espresso',
    price: 2,
    category: 'cafe',
    description: 'Café court et intense, la base de tous nos cafés.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'allonge',
    slug: 'allonge',
    name: 'Allongé',
    price: 2,
    category: 'cafe',
    description: 'Espresso allongé avec de l\'eau chaude.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'double',
    slug: 'double',
    name: 'Double',
    price: 3,
    category: 'cafe',
    description: 'Double dose d\'espresso pour les amateurs de café corsé.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'macchiato',
    slug: 'macchiato',
    name: 'Macchiato',
    price: 3,
    category: 'cafe',
    description: 'Espresso "taché" d\'une pointe de mousse de lait.',
    image: '/images/products/macchiato.jpg',
    available: true
  },
  {
    id: 'cappuccino',
    slug: 'cappuccino',
    name: 'Cappuccino',
    price: 4,
    category: 'cafe',
    description: 'Espresso, lait chaud et mousse de lait onctueuse.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'flat-white',
    slug: 'flat-white',
    name: 'Flat White',
    price: 4.5,
    category: 'cafe',
    description: 'Double espresso avec lait micro-moussé, texture veloutée.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'latte-madeleine',
    slug: 'latte-madeleine',
    name: 'Latte Madeleine',
    price: 5.5,
    category: 'cafe',
    description: 'Latte aux notes de madeleine, doux et gourmand.',
    image: '/images/products/cafe-cascara.jpg',
    badges: ['nouveau'],
    available: true
  },
  {
    id: 'latte-caramel',
    slug: 'latte-caramel',
    name: 'Latte Caramel',
    price: 5.5,
    category: 'cafe',
    description: 'Latte au caramel beurre salé, un classique réconfortant.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'latte-moment',
    slug: 'latte-du-moment',
    name: 'Latte du Moment',
    price: 6,
    category: 'cafe',
    description: 'Notre création du moment. Demandez-nous !',
    image: '/images/products/cafe-cascara.jpg',
    badges: ['saisonnier'],
    available: true
  },
  {
    id: 'dirty-chai',
    slug: 'dirty-chai',
    name: 'Dirty Chaï',
    price: 6,
    category: 'cafe',
    description: 'Chaï latte avec un shot d\'espresso. Épicé et caféiné.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },
  {
    id: 'mocha',
    slug: 'mocha',
    name: 'Mocha',
    price: 6,
    category: 'cafe',
    description: 'Espresso, chocolat et lait moussé. Un délice chocolaté.',
    image: '/images/products/cafe-cascara.jpg',
    available: true
  },

  // ============ BOISSONS CHAUDES ============
  {
    id: 'chocolat-chaud',
    slug: 'chocolat-chaud',
    name: 'Chocolat Chaud',
    price: 5,
    category: 'boisson-chaude',
    description: 'Chocolat fondu et lait chaud, réconfort absolu.',
    image: '/images/products/chocolat-chaud.jpg',
    available: true
  },
  {
    id: 'matcha-latte',
    slug: 'matcha-latte',
    name: 'Matcha Latte',
    price: 5,
    category: 'boisson-chaude',
    description: 'Thé matcha de qualité cérémoniale et lait moussé.',
    image: '/images/products/matcha-latte.jpg',
    available: true
  },
  {
    id: 'chai-latte',
    slug: 'chai-latte',
    name: 'Chaï Latte',
    price: 5,
    category: 'boisson-chaude',
    description: 'Mélange d\'épices indiennes et lait onctueux.',
    image: '/images/products/chai-latte.jpg',
    available: true
  },
  {
    id: 'golden-latte',
    slug: 'golden-latte',
    name: 'Golden Latte',
    price: 5,
    category: 'boisson-chaude',
    description: 'Lait doré au curcuma, gingembre et épices.',
    image: '/images/products/golden-latte.jpg',
    badges: ['vegan'],
    available: true
  },
  {
    id: 'the',
    slug: 'the',
    name: 'Thé',
    price: 4.5,
    category: 'boisson-chaude',
    description: 'Sélection de thés de qualité. Demandez notre carte.',
    image: '/images/products/the.jpg',
    available: true
  },
  {
    id: 'infusion',
    slug: 'infusion',
    name: 'Infusion',
    price: 4.5,
    category: 'boisson-chaude',
    description: 'Infusions maison aux plantes et fruits.',
    image: '/images/products/infusion.jpg',
    available: true
  },

  // ============ BOISSONS FRAÎCHES ============
  {
    id: 'eau-plate',
    slug: 'eau-plate',
    name: 'Eau Plate',
    price: 2.5,
    category: 'boisson-fraiche',
    description: 'Eau minérale naturelle.',
    image: '/images/products/eau-plate.jpg',
    available: true
  },
  {
    id: 'eau-gazeuse',
    slug: 'eau-gazeuse',
    name: 'Eau Gazeuse',
    price: 2.5,
    category: 'boisson-fraiche',
    description: 'Eau pétillante naturelle.',
    image: '/images/products/eau-gazeuse.jpg',
    available: true
  },
  {
    id: 'jus-presse-froid',
    slug: 'jus-presse-a-froid',
    name: 'Jus Pressé à Froid',
    price: 4.5,
    category: 'boisson-fraiche',
    description: 'Jus de fruits et légumes frais pressés à froid.',
    image: '/images/products/jus-froid.jpg',
    available: true
  },
  {
    id: 'latte-glace',
    slug: 'latte-glace',
    name: 'Latté Glacé',
    price: 5,
    category: 'boisson-fraiche',
    description: 'Espresso sur glace avec lait froid.',
    image: '/images/products/latte-glace.jpg',
    available: true
  },
  {
    id: 'matcha-glace',
    slug: 'matcha-glace',
    name: 'Matcha Glacé',
    price: 5,
    category: 'boisson-fraiche',
    description: 'Matcha fouetté sur glace avec lait.',
    image: '/images/products/matcha-glace.jpg',
    available: true
  },
  {
    id: 'chai-glace',
    slug: 'chai-glace',
    name: 'Chaï Glacé',
    price: 5,
    category: 'boisson-fraiche',
    description: 'Chaï épicé servi glacé.',
    image: '/images/products/chai-glace.jpg',
    available: true
  },
  {
    id: 'cold-brew',
    slug: 'cold-brew',
    name: 'Cold Brew',
    price: 5,
    category: 'boisson-fraiche',
    description: 'Café infusé à froid pendant 24h, doux et aromatique.',
    image: '/images/products/cold-brew.jpg',
    available: true
  },
  {
    id: 'kombucha',
    slug: 'kombucha',
    name: 'Kombucha',
    price: 5,
    category: 'boisson-fraiche',
    description: 'Boisson fermentée, pétillante et vivifiante.',
    image: '/images/products/kombucha.jpg',
    available: true
  },

  // ============ SMOOTHIES ============
  {
    id: 'smoothie-cafe',
    slug: 'smoothie-cafe-banane',
    name: 'Smoothie Café Banane',
    price: 7,
    category: 'smoothie',
    description: 'Café, banane, lait d\'amande et dattes.',
    image: '/images/products/smoothie-cafe.jpg',
    ingredients: ['Café', 'Banane', 'Lait d\'amande', 'Dattes'],
    available: true
  },
  {
    id: 'smoothie-chocolat',
    slug: 'smoothie-chocolat-cacahuete',
    name: 'Smoothie Chocolat Cacahuète',
    price: 7,
    category: 'smoothie',
    description: 'Chocolat noir, beurre de cacahuète, banane et lait.',
    image: '/images/products/smoothie-chocolat.jpg',
    ingredients: ['Chocolat noir', 'Beurre de cacahuète', 'Banane', 'Lait'],
    available: true
  },

  // ============ DOUCEURS SUCRÉES ============
  {
    id: 'cookie-chocolat-noisettes',
    slug: 'cookie-chocolat-noir-noisettes',
    name: 'Cookie Chocolat Noir Noisettes',
    price: 3.5,
    category: 'patisserie',
    description: 'Cookie maison généreux au chocolat noir et éclats de noisettes.',
    image: '/images/products/cookie-chocolat.jpg',
    available: true
  },
  {
    id: 'cookie-cacahuetes',
    slug: 'cookie-beurre-cacahuetes',
    name: 'Cookie Beurre de Cacahuètes',
    price: 3.5,
    category: 'patisserie',
    description: 'Cookie au beurre de cacahuètes, sans gluten et sans lactose.',
    image: '/images/products/cookie-cacahuete.jpg',
    badges: ['sans-gluten'],
    note: 'Sans gluten & sans lactose',
    available: true
  },
  {
    id: 'cake-moment',
    slug: 'cake-du-moment',
    name: 'Cake du Moment',
    price: 4,
    category: 'patisserie',
    description: 'Notre cake maison qui change selon les saisons.',
    image: '/images/products/cake.jpg',
    badges: ['saisonnier'],
    available: true
  },
  {
    id: 'granola-maison',
    slug: 'granola-maison',
    name: 'Granola Maison',
    price: 7,
    category: 'patisserie',
    description: 'Granola maison accompagné de fruits de saison, yaourt grec et beurre de cacahuètes.',
    image: '/images/products/granola.jpg',
    available: true
  },

  // ============ MERCH ============
  {
    id: 'mug-cascara',
    slug: 'mug-cascara-ceramique',
    name: 'Mug Cascara',
    price: 18,
    category: 'merch',
    description: 'Mug en céramique artisanale, 350ml. Fabriqué localement.',
    image: '/images/products/mug.jpg',
    available: true
  },
  {
    id: 'tote-bag',
    slug: 'tote-bag-cascara',
    name: 'Tote Bag Cascara',
    price: 15,
    category: 'merch',
    description: 'Sac en coton bio, sérigraphie du logo Cascara.',
    image: '/images/products/tote-bag.jpg',
    available: true
  },
  {
    id: 'gobelet-reutilisable',
    slug: 'gobelet-reutilisable',
    name: 'Gobelet Réutilisable',
    price: 12,
    category: 'merch',
    description: 'Gobelet isotherme 350ml, parfait pour vos cafés à emporter.',
    image: '/images/products/gobelet.jpg',
    available: true
  }
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.badges?.includes('nouveau') || p.category === 'cafe').slice(0, 4);
};

// Note: Supp. lait d'avoine, coco et amande +0,50€
