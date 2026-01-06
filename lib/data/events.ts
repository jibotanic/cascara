import { Event } from '../types';

export const events: Event[] = [
  {
    id: 'latte-art-janvier',
    title: 'Atelier Latte Art',
    date: '2025-01-15',
    time: '14:00 - 16:00',
    description: 'Initiez-vous au latte art avec notre barista. Apprenez à créer cœurs, feuilles et tulipes.',
    image: '/images/events/latte-art.jpg'
  },
  {
    id: 'degustation-ethiopie',
    title: 'Dégustation Cafés d\'Éthiopie',
    date: '2025-01-22',
    time: '17:00 - 19:00',
    description: 'Voyage gustatif au cœur de l\'Éthiopie avec Iris de la Brûlerie Möka. 4 cafés à découvrir.',
    partner: 'moka',
    image: '/images/events/degustation.jpg'
  },
  {
    id: 'popup-plantes',
    title: 'Pop-up Plantes & Café',
    date: '2025-01-28',
    time: '10:00 - 18:00',
    description: 'Vente de plantes d\'intérieur par notre partenaire végétal du moment. Café offert pour tout achat.',
    partner: 'pop-ups',
    image: '/images/events/popup-plantes.jpg'
  },
  {
    id: 'brunch-fevrier',
    title: 'Brunch du Dimanche',
    date: '2025-02-02',
    time: '10:00 - 14:00',
    description: 'Brunch gourmand avec nos partenaires : pâtisseries de Marion, viennoiseries Saint Honoré, plats Cuisine de Famille.',
    image: '/images/events/brunch.jpg'
  },
  {
    id: 'the-lorene',
    title: 'Rencontre avec Lorène',
    date: '2025-02-08',
    time: '15:00 - 17:00',
    description: 'Découvrez l\'univers de Lorène et ses créations de thés. Dégustation et conseils personnalisés.',
    partner: 'lorene',
    image: '/images/events/the-lorene.jpg'
  },
  {
    id: 'atelier-patisserie',
    title: 'Atelier Pâtisserie avec Marion',
    date: '2025-02-15',
    time: '14:00 - 17:00',
    description: 'Apprenez à réaliser le cookie parfait avec notre cheffe pâtissière. Places limitées.',
    partner: 'marion',
    image: '/images/events/atelier-patisserie.jpg'
  }
];

export const getUpcomingEvents = (count: number = 3): Event[] => {
  const today = new Date().toISOString().split('T')[0];
  return events
    .filter(e => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
};
