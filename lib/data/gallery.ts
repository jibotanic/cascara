import { GalleryImage } from '../types';

export const galleryImages: GalleryImage[] = [
  // Lieu
  { id: 'lieu-1', src: '/images/gallery/lieu-vitraux.jpg', alt: 'Vitraux colorés du coffee shop', category: 'lieu' },
  { id: 'lieu-2', src: '/images/gallery/lieu-comptoir.jpg', alt: 'Comptoir en bois et machine à café', category: 'lieu' },
  { id: 'lieu-3', src: '/images/gallery/lieu-terrasse.jpg', alt: 'Terrasse ensoleillée', category: 'lieu' },
  { id: 'lieu-4', src: '/images/gallery/lieu-interieur.jpg', alt: 'Intérieur chaleureux avec plantes', category: 'lieu' },
  // Produits
  { id: 'produit-1', src: '/images/gallery/produit-latte.jpg', alt: 'Latte art en forme de feuille', category: 'produits' },
  { id: 'produit-2', src: '/images/gallery/produit-patisseries.jpg', alt: 'Assortiment de pâtisseries maison', category: 'produits' },
  { id: 'produit-3', src: '/images/gallery/produit-grains.jpg', alt: 'Grains de café fraîchement torréfiés', category: 'produits' },
  { id: 'produit-4', src: '/images/gallery/produit-packaging.jpg', alt: 'Packaging kraft Cascara', category: 'produits' },
  // Communauté
  { id: 'communaute-1', src: '/images/gallery/communaute-clients.jpg', alt: 'Clients savourant leur café', category: 'communaute' },
  { id: 'communaute-2', src: '/images/gallery/communaute-equipe.jpg', alt: 'L\'équipe Cascara souriante', category: 'communaute' },
  { id: 'communaute-3', src: '/images/gallery/communaute-partage.jpg', alt: 'Moment de partage autour d\'un café', category: 'communaute' },
  // Événements
  { id: 'event-1', src: '/images/gallery/event-atelier.jpg', alt: 'Atelier latte art en cours', category: 'evenements' },
  { id: 'event-2', src: '/images/gallery/event-degustation.jpg', alt: 'Dégustation de cafés de spécialité', category: 'evenements' },
  { id: 'event-3', src: '/images/gallery/event-popup.jpg', alt: 'Pop-up plantes au coffee shop', category: 'evenements' },
];

export const getGalleryByCategory = (category: string): GalleryImage[] => {
  if (category === 'all') return galleryImages;
  return galleryImages.filter(img => img.category === category);
};

export const getFeaturedGallery = (count: number = 6): GalleryImage[] => {
  return galleryImages.slice(0, count);
};
