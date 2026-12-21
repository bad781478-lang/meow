export type DietaryType = '100% Vegan' | 'Vegetarian' | 'Vegan Options';
export type PriceTier = '₹' | '₹₹' | '₹₹₹';
export type CityName = 'Jaipur' | 'Delhi' | 'Mumbai' | 'Bengaluru' | 'Goa';

export interface RestaurantReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  dishTried?: string;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  city: CityName;
  area: string;
  address: string;
  dietaryType: DietaryType;
  priceTier: PriceTier;
  cuisines: string[];
  rating: number;
  reviewCount: number;
  openingHours: string;
  phone: string;
  image: string;
  gallery: string[];
  description: string;
  story: string;
  highlights: string[];
  amenities: string[];
  coordinates: { x: number; y: number }; // Schematic India map coordinates (0-100 viewBox space)
  demoReviews: RestaurantReview[];
}

export type ProductCategory =
  | 'All'
  | 'Dairy-free alternatives'
  | 'Plant-based milk'
  | 'Vegan cheese'
  | 'Plant-based meat'
  | 'Vegan snacks'
  | 'Chocolates'
  | 'Vegan groceries'
  | 'Protein and supplements'
  | 'Personal care'
  | 'Home care'
  | 'Clothing';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  originalPrice?: number;
  unit: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  ingredientsOrMaterial: string[];
  usageNotes: string;
  nutritionPerServing?: { label: string; value: string }[];
  relatedIds: string[];
}

export type NutritionTopic =
  | 'All'
  | 'Vitamin B12'
  | 'Protein'
  | 'Iron'
  | 'Calcium'
  | 'Vitamin D'
  | 'Omega-3'
  | 'Zinc'
  | 'Iodine'
  | 'Vegan meal planning'
  | 'Sports nutrition';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleReference {
  title: string;
  source: string;
  year?: string;
  url: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  topic: Exclude<NutritionTopic, 'All'>;
  readTime: string;
  updatedAt: string;
  featured?: boolean;
  image: string;
  summary: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  references: ArticleReference[];
  relatedIds: string[];
}

export type CommunityPostType = 'Meal Share' | 'Lifestyle Tip' | 'Experience' | 'Restaurant Pick';

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  city: string;
  type: CommunityPostType;
  title: string;
  excerpt: string;
  body: string;
  image?: string;
  tags: string[];
  likes: number;
  comments: number;
  timestamp: string;
  trending?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface DemoOrder {
  id: string;
  date: string;
  status: 'Confirmed (Demo)' | 'Packed (Demo)' | 'Delivered (Demo)';
  items: OrderItemSummary[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingCity: string;
}

export interface DemoUser {
  name: string;
  email: string;
  city: string;
  memberSince: string;
  bio: string;
  dietPreference: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  variant?: 'default' | 'success' | 'info';
}
