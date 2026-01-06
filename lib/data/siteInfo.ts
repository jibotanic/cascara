export const siteInfo = {
  name: 'Cascara',
  handle: '@Cascara.aix',
  tagline: '☕️ Café de spécialité • Gourmandises sucrées & salées',
  shortBio: 'Coffee shop de spécialité à Aix — sucré & salé',
  
  location: {
    street: '15 rue Matheron',
    postalCode: '13100',
    city: 'Aix-en-Provence',
    country: 'France',
    full: '15 rue Matheron, 13100 Aix-en-Provence',
    googleMapsUrl: 'https://maps.google.com/?q=15+rue+Matheron+13100+Aix-en-Provence',
  },
  
  hours: {
    display: 'Mar–Sam • 9h–17h',
    structured: {
      monday: { open: false },
      tuesday: { open: true, start: '09:00', end: '17:00' },
      wednesday: { open: true, start: '09:00', end: '17:00' },
      thursday: { open: true, start: '09:00', end: '17:00' },
      friday: { open: true, start: '09:00', end: '17:00' },
      saturday: { open: true, start: '09:00', end: '17:00' },
      sunday: { open: false },
    },
  },
  
  contact: {
    phone: '04 42 12 34 56',
    email: 'hello@cascara.coffee',
  },
  
  social: {
    instagram: 'https://www.instagram.com/cascara.aix/?hl=en',
    tiktok: 'https://www.tiktok.com/@cascara.aix',
    linktree: 'https://linktr.ee/Cascara.aix',
  },
  
  reviewUrl: 'https://g.page/r/CbCZMwDFH89nEAE/review',
  
  founder: 'Sonia',
  
  pressMentions: [
    {
      id: 'ichtus',
      label: 'Les jolis mots d\'Ichtus Magazine',
      source: 'Ichtus Magazine',
      quote: 'Rigueur, sélection et convivialité sont les maîtres mots du nouveau café aixois Cascara.',
      url: 'https://ichtusmagazine.fr/2025/10/03/cascara-cafe-aixois-qui-change-la-facon-de-savourer-un-espresso/',
    },
    {
      id: 'sesame',
      label: 'Cascara dans le guide Sésame',
      source: 'Guide Sésame',
      quote: null,
      url: 'https://www.le-guide-sesame.com/fr/adresses/cascara',
    },
    {
      id: 'lovespots',
      label: 'Love Spot est passé par Cascara',
      source: 'Love Spots',
      quote: 'Tout est dans le nom : Cascara... bâtisse historique du centre d\'Aix... coffee-shop de poche... banc en bois, comptoir en zelliges...',
      url: 'https://aix-en-provence.love-spots.com/adresses/manger/cafes-aix/19827-cascara.html',
    },
  ],
};
