export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  thcFree?: boolean;
}

export const categories = [
  { id: 'cbd', label: 'CBD', icon: 'leaf' },
  { id: 'vape', label: 'Vape', icon: 'cloud' },
  { id: 'e-liquide', label: 'E-liquides', icon: 'drop' },
  { id: 'accessoires', label: 'Accessoires', icon: 'gear' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Huile CBD Full Spectrum 10%',
    category: 'cbd',
    price: 34.9,
    originalPrice: 42.9,
    image:
      'https://images.unsplash.com/photo-1610398760894-53727a1a85a5?w=600&h=600&fit=crop&q=80',
    badge: 'Best-seller',
    thcFree: true,
  },
  {
    id: 2,
    name: 'Fleurs CBD Indoor Amnesia',
    category: 'cbd',
    price: 24.5,
    image:
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee8b9e4?w=600&h=600&fit=crop&q=80',
    badge: 'Nouveau',
    thcFree: true,
  },
  {
    id: 3,
    name: 'Kit Pod Vaporesso XROS 4',
    category: 'vape',
    price: 29.99,
    image:
      'https://images.unsplash.com/photo-1607891834439-822942d788fa?w=600&h=600&fit=crop&q=80',
    badge: 'TPD OK',
  },
  {
    id: 4,
    name: 'E-liquide Menthe Glaciale 50ml',
    category: 'e-liquide',
    price: 12.9,
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=600&fit=crop&q=80',
  },
  {
    id: 5,
    name: 'Gummies CBD Fruits Rouges x30',
    category: 'cbd',
    price: 19.9,
    originalPrice: 24.9,
    image:
      'https://images.unsplash.com/photo-1587854692152-c3d09a3b7b24?w=600&h=600&fit=crop&q=80',
    thcFree: true,
  },
  {
    id: 6,
    name: 'Mod Box GeekVape Aegis Legend 3',
    category: 'vape',
    price: 64.9,
    image:
      'https://images.unsplash.com/photo-1604521721403-0c23e5f58d33?w=600&h=600&fit=crop&q=80',
    badge: 'Premium',
  },
  {
    id: 7,
    name: 'Capsules CBD 15mg x60',
    category: 'cbd',
    price: 27.5,
    image:
      'https://images.unsplash.com/photo-1587854692152-c3d09a3b7b24?w=600&h=600&fit=crop&q=80',
    thcFree: true,
  },
  {
    id: 8,
    name: 'Résistances Mesh Pack x5',
    category: 'accessoires',
    price: 14.5,
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=600&fit=crop&q=80',
  },
];

export const heroStats = [
  { value: '200+', label: 'References' },
  { value: '100%', label: 'Conforme TPD' },
  { value: '48h', label: 'Livraison France' },
  { value: '4.9', label: 'Note clients' },
];

export const features = [
  {
    title: 'CBD Legal certifie',
    description:
      'Tous nos produits CBD respectent la legislation francaise avec analyses labo disponibles.',
    color: '#4CAF50',
  },
  {
    title: 'TPD Manager integre',
    description:
      'Controle automatique des restrictions de vente selon votre age et votre region.',
    color: '#FF6F00',
  },
  {
    title: 'Paiement securise',
    description:
      'Transactions protegees via MONEI et Viva Wallet pour un checkout en toute confiance.',
    color: '#E60023',
  },
];
