import { api } from '../../services/api';
import type { Product as BackendProduct } from '../../types/backend';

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
  numRatings?: number
  categoryName?: string
  categoryId?: number
}

// This will now be populated from the backend
export let products: Product[] = [];

export const fetchProducts = async () => {
  try {
    const response = await api.get('/api/products');
    const backendProducts: BackendProduct[] = response.data || [];

    products = backendProducts.map((p) => {
      const sellingPrice = p.sellingPrice ?? p.mrpPrice ?? 0;
      const mrpPrice = p.mrpPrice ?? sellingPrice;
      const discount = p.discount ?? (mrpPrice ? Math.max(0, Math.round(((mrpPrice - sellingPrice) / mrpPrice) * 100)) : 0);
      const categoryName = p.category?.name ?? p.categoryName ?? 'General';
      const ratingValue = typeof p.numRatings === 'number' ? Math.min(5, Math.max(0, p.numRatings)) : 0;

      return {
        id: p.id,
        name: p.title,
        price: `$${sellingPrice}`,
        priceValue: sellingPrice,
        badge: discount > 0 ? `${discount}% OFF` : undefined,
        category: categoryName,
        image: p.images && p.images.length > 0 ? p.images[0] : 'https://via.placeholder.com/300',
        description: p.description || '',
        rating: ratingValue,
        mrpPrice,
        sellingPrice,
        discount,
        quantity: p.quantity ?? 0,
        size: p.size ?? undefined,
        images: p.images ?? [],
        numRatings: p.numRatings ?? 0,
        categoryName,
        categoryId: p.category?.id ?? undefined,
      };
    });

    return products;
  } catch (error) {
    console.error("Failed to fetch products", error);
    return [];
  }
};

export const backgroundVideo =
  'https://cdn.coverr.co/videos/coverr-hair-salon-closeup-1671/1080p.mp4'

export const backgroundStill =
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80'
