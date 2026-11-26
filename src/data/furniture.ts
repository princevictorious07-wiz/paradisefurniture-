export type FurnitureCategory = 'Living Room' | 'Dining' | 'Bedroom' | 'Workspace';

export interface FurnitureProduct {
  id: string;
  name: string;
  category: FurnitureCategory;
  material: string;
  dimensions: string;
  price: number;
  availability: 'In Stock' | 'Made to Order';
  leadTime: string;
  finishes: string[];
  description: string;
  image: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_living_room_1795712788436.jpg';

export const FURNITURE_CATALOG: FurnitureProduct[] = [
  {
    id: 'katsina-linen-sofa',
    name: 'Katsina Three-Seater Linen Sofa',
    category: 'Living Room',
    material: 'Solid Teak & Woven Sand Linen',
    dimensions: '220 × 92 × 82 cm',
    price: 485000,
    availability: 'In Stock',
    leadTime: 'Ready for Wukari & Taraba dispatch in 48 hours',
    finishes: ['Warm Sand Linen', 'Oatmeal Bouclé', 'Charcoal Weave'],
    description:
      'Tailored deep-seated three-seater built over a kiln-dried solid teak plinth with high-resilience cushions and removable woven linen covers.',
    image: '/src/assets/images/product_linen_sofa_1795712788850.jpg',
  },
  {
    id: 'wukari-mahogany-dining',
    name: 'Wukari Six-Seater Dining Ensemble',
    category: 'Dining',
    material: 'Solid Mahogany & Natural Rattan',
    dimensions: '195 × 95 × 76 cm',
    price: 640000,
    availability: 'In Stock',
    leadTime: 'Includes table and six rattan-back dining chairs',
    finishes: ['Warm Mahogany', 'Smoked Walnut'],
    description:
      'Hand-finished solid mahogany dining table with softly chamfered edges, paired with six breathable cane-back chairs upholstered in natural cotton.',
    image: '/src/assets/images/product_mahogany_dining_1795712790340.jpg',
  },
  {
    id: 'taraba-walnut-bed',
    name: 'Taraba Platform King Bed Frame',
    category: 'Bedroom',
    material: 'Solid Walnut & Oat Linen',
    dimensions: '215 × 195 × 112 cm',
    price: 590000,
    availability: 'Made to Order',
    leadTime: 'Crafted to specification in 10–14 days',
    finishes: ['Natural Walnut', 'Dark Espresso Walnut'],
    description:
      'Architectural low-profile platform bed featuring an extended upholstered headboard and integrated floating bedside shelves with concealed cable routing.',
    image: '/src/assets/images/product_walnut_bed_1795712790078.jpg',
  },
  {
    id: 'benue-oak-armchair',
    name: 'Benue Sculpted Lounge Armchair',
    category: 'Living Room',
    material: 'Curved Solid Oak & Cognac Leather',
    dimensions: '76 × 84 × 79 cm',
    price: 265000,
    availability: 'In Stock',
    leadTime: 'Ready for immediate pickup or delivery',
    finishes: ['Cognac Leather', 'Chestnut Saddle', 'Warm Sand Linen'],
    description:
      'Steam-bent solid oak frame with organic swept armrests and full-grain aniline leather cushioning angled for long reading sessions.',
    image: '/src/assets/images/product_oak_armchair_1795712789321.jpg',
  },
  {
    id: 'chancellor-fluted-desk',
    name: 'Chancellor Fluted Executive Desk',
    category: 'Workspace',
    material: 'Fluted Hardwood & Brushed Brass',
    dimensions: '160 × 75 × 76 cm',
    price: 380000,
    availability: 'In Stock',
    leadTime: 'Includes sculpted timber study chair',
    finishes: ['Walnut & Brass', 'Natural Oak & Matte Bronze'],
    description:
      'Hand-fluted drawer fronts fitted with solid brushed brass pulls and smooth soft-close runners, balanced on tapered hardwood legs.',
    image: '/src/assets/images/product_executive_desk_1795712791269.jpg',
  },
  {
    id: 'savanna-living-suite',
    name: 'Savanna Bouclé & Walnut Living Suite',
    category: 'Living Room',
    material: 'Cream Bouclé & Solid Walnut Table',
    dimensions: 'Sofa 230 cm · Table 120 × 65 cm',
    price: 820000,
    availability: 'Made to Order',
    leadTime: 'Complete 3-piece living set crafted in 14 days',
    finishes: ['Cream Bouclé / Walnut', 'Warm Stone / Teak'],
    description:
      'Curved bouclé three-seater, matching sculptural accent chair, and solid walnut plank coffee table proportioned for open-plan reception rooms.',
    image: '/src/assets/images/hero_living_room_1795712788436.jpg',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
