import { api } from '../../services/api';
import type {
  PaginatedResponse,
  Product as BackendProduct,
  ProductDTO,
  ProductFullCardDTO
} from '../../types/backend';

type ProductSource = BackendProduct | ProductDTO;
type PaginationMeta = Omit<PaginatedResponse<unknown>, 'content'>;

export type Product = {
  id: number
  name: string
  price: string
  priceValue: number
  badge?: string
  category: string
  image: string
  description: string
  rating: number
  mrpPrice?: number
  sellingPrice?: number
  discount?: number
  quantity?: number
  size?: string
  images?: string[]
  fullCard?: ProductFullCardDTO
  fullCardImages?: string[]
  numRatings?: number
  categoryName?: string
  categoryId?: number
  sellerId?: number
}

export type PaginatedProductList = Product[] & {
  _pagination?: PaginationMeta
}

export const LUXURY_CATEGORIES = [
  'Signature',
  'Oud & Amber',
  'Floral',
  'Citrus',
  'Woody',
  'Musk & Suede',
  'Fresh & Aquatic',
  'Leather',
  'Gourmand',
  'Spice'
] as const

const LUXURY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  { category: 'Oud & Amber', keywords: ['oud', 'amber', 'resin', 'benzoin', 'labdanum'] },
  { category: 'Floral', keywords: ['floral', 'rose', 'jasmine', 'gardenia', 'tuberose', 'iris', 'violet', 'peony'] },
  { category: 'Citrus', keywords: ['citrus', 'bergamot', 'lemon', 'neroli', 'orange', 'grapefruit', 'lime'] },
  { category: 'Woody', keywords: ['woody', 'cedar', 'sandal', 'vetiver', 'patchouli', 'oakmoss'] },
  { category: 'Musk & Suede', keywords: ['musk', 'suede', 'powder', 'cashmere'] },
  { category: 'Fresh & Aquatic', keywords: ['fresh', 'aquatic', 'marine', 'sea', 'water', 'ozone'] },
  { category: 'Leather', keywords: ['leather', 'smoke', 'tobacco'] },
  { category: 'Gourmand', keywords: ['gourmand', 'vanilla', 'tonka', 'cacao', 'caramel', 'praline'] },
  { category: 'Spice', keywords: ['spice', 'spicy', 'saffron', 'cardamom', 'pepper', 'cinnamon', 'clove'] }
]

const getLuxuryCategory = (value: string) => {
  const text = value.toLowerCase()
  const directMatch = LUXURY_CATEGORIES.find((category) => text.includes(category.toLowerCase()))
  if (directMatch) return directMatch

  for (const { category, keywords } of LUXURY_KEYWORDS) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return category
    }
  }

  return 'Signature'
}

const attachPagination = (items: Product[], backendData: unknown): PaginatedProductList => {
  const result = items as PaginatedProductList;

  if (backendData && typeof backendData === 'object' && !Array.isArray(backendData)) {
    const paginated = backendData as Partial<PaginatedResponse<unknown>>;
    result._pagination = {
      totalPages: paginated.totalPages ?? 1,
      totalElements: paginated.totalElements ?? items.length,
      number: paginated.number ?? 0,
      size: paginated.size ?? items.length
    };
  }

  return result;
};

export const mapBackendToProduct = (p: ProductSource): Product => {
  const sellingPrice = p.sellingPrice ?? p.mrpPrice ?? 0;
  const mrpPrice = p.mrpPrice ?? sellingPrice;
  const discount = p.discount ?? (mrpPrice ? Math.max(0, Math.round(((mrpPrice - sellingPrice) / mrpPrice) * 100)) : 0);
  const title = p.title ?? 'Untitled Scent';
  const categoryName = ('category' in p ? p.category?.name : undefined) ?? p.categoryName ?? 'Signature';
  const luxuryCategory = getLuxuryCategory([title, p.description, categoryName].filter(Boolean).join(' '));
  const ratingValue = 4.8; 

  // Use local images from /assets/perfumes
  // We have 27 images, so we use (id % 27) + 1 to pick one
  const imageIndex = (p.id % 27) + 1;
  const extension = imageIndex > 25 ? 'webp' : 'png';
  const localImage = `/assets/perfumes/perfume-${imageIndex}.${extension}`;

  const backendImages = p.images || [];
  const mainImage = backendImages.length > 0 ? backendImages[0] : localImage;

  return {
    id: p.id,
    name: title,
    price: `€${sellingPrice.toFixed(2)}`,
    priceValue: sellingPrice,
    badge: discount > 0 ? `${discount}% OFF` : undefined,
    category: luxuryCategory,
    image: mainImage,
    description: p.description || '',
    rating: ratingValue,
    mrpPrice,
    sellingPrice,
    discount,
    quantity: p.quantity ?? 0,
    size: p.size ?? undefined,
    fullCard: p.fullCard,
    fullCardImages: p.fullCardImages || [],
    images: backendImages.length > 0 ? backendImages : [localImage],
    numRatings: p.numRatings ?? 0,
    categoryName,
    categoryId: ('category' in p ? p.category?.id : undefined) ?? p.categoryId ?? undefined,
    sellerId: 'seller' in p ? p.seller?.id ?? undefined : undefined
  };
};

// This will now be populated from the backend
export let products: Product[] = [];

export const fetchProducts = async (page: number = 0, size: number = 10): Promise<PaginatedProductList> => {
  try {
    const response = await api.get('/api/products', {
      params: { page, size }
    });
    const backendData = response.data;
    const backendProducts: BackendProduct[] = Array.isArray(backendData) ? backendData : (backendData.content || []);

    const mappedProducts = backendProducts.map(mapBackendToProduct);
    
    if (page === 0) products = mappedProducts;

    return attachPagination(mappedProducts, backendData);
  } catch (error) {
    console.error("Failed to fetch products", error);
    return [] as PaginatedProductList;
  }
};

export const searchProducts = async (params: {
  category?: string;
  title?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  sizeParam?: number;
  sort?: string[];
}): Promise<PaginatedProductList> => {
  try {
    const response = await api.get('/api/products/search', {
      params: {
        category: params.category,
        title: params.title,
        minPrice: params.minPrice,
        maxPrice: params.maxPrice,
        page: params.page,
        sizeParam: params.sizeParam,
        sort: params.sort
      }
    });
    
    const backendData = response.data;
    const backendProducts: BackendProduct[] = Array.isArray(backendData) ? backendData : (backendData.content || []);
    const mappedProducts = backendProducts.map(mapBackendToProduct);
    return attachPagination(mappedProducts, backendData);
  } catch (error) {
    console.error("Failed to search products", error);
    return [] as PaginatedProductList;
  }
};

export const backgroundVideo = '/assets/perfumes/hero-vid-1.mp4';
export const backgroundStill = '/assets/perfumes/perfume-1.png';
