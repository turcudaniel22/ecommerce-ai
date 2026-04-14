export type UserRole = 'ROLE_CUSTOMER' | 'ROLE_ADMIN' | 'ROLE_SELLER';

export type AccountStatus =
  | 'PENDING_VERIFICATION'
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'DEACTIVATED'
  | 'BANNED'
  | 'CLOSED';

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

export type OrderStatus = 'PENDING' | 'PLACED' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCEL';

export type DiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT';

export type PaginatedResponse<T> = {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
};

export type Category = {
  id: number;
  name: string;
  categoryId: string;
  level: number;
  parentCategory?: Category | null;
};

export type HomeCategorySection = 'GRID' | 'SHOP_BY_CATEGORY' | 'HAIR_CATEGORY' | 'DEAL_CATEGORY' | 'DEALS';

export type HomeCategory = {
  id: number;
  name?: string;
  image?: string;
  categoryId?: string;
  section?: HomeCategorySection;
};

export type MaisonSectionType = 'HERO' | 'MANIFESTO' | 'CRAFT' | 'STANDARD';

export type MaisonSection = {
  id: number;
  sectionType: MaisonSectionType;
  title?: string;
  description?: string;
  image?: string;
  videoUrl?: string;
  buttonText?: string;
  displayOrder?: number;
};

export type HomeSectionType = 'HERO' | 'GALLERY' | 'TESTIMONIAL' | 'LIFESTYLE' | 'BRANDING' | 'PROFILE';

export type HomeSection = {
  id: number;
  sectionType: HomeSectionType;
  title?: string;
  subtitle?: string;
  description?: string;
  mainImage?: string;
  videoUrl?: string;
  productThumbnail?: string;
  buttonText?: string;
  buttonLink?: string;
  displayOrder?: number;
};

export type DealDTO = {
  id: number;
  discount?: number;
  homeCategoryId?: number;
  homeCategoryName?: string;
};

export type CouponDTO = {
  id: number;
  code?: string;
  discountType?: DiscountType;
  discountValue?: number;
  minimumOrderAmount?: number;
  usageLimit?: number | null;
  usageCount?: number;
  expiryDate?: string | null;
  active?: boolean;
};

export type User = {
  id: number;
  fullName?: string;
  email?: string;
  role?: UserRole;
  phoneNumber?: string;
};

export type Seller = {
  id: number;
  sellerName?: string;
  phoneNumber?: string;
  email?: string;
  role?: UserRole;
  isEmailVerified?: boolean;
  accountStatus?: AccountStatus;
  GSTIN?: string;
};

export type ProductFullCardDTO = {
  eyebrow?: string;
  headline?: string;
  body?: string;
  videoUrl?: string;
  videoThumbnail?: string;
  topNotes?: string;
  heartNotes?: string;
  baseNotes?: string;
  houseInsight?: string;
  wearingRitual?: string;
  collectionMessage?: string;
};

export type ProductFullCard = ProductFullCardDTO;

export type Product = {
  id: number;
  title: string;
  description?: string;
  mrpPrice?: number;
  sellingPrice?: number;
  discount?: number;
  quantity?: number;
  size?: string;
  images?: string[];
  fullCardImages?: string[];
  fullCard?: ProductFullCardDTO;
  numRatings?: number;
  category?: Category | null;
  categoryName?: string;
  categoryId?: number;
  seller?: Seller | null;
  createdAt?: string;
};

export type ProductDTO = {
  id: number;
  title?: string;
  description?: string;
  mrpPrice?: number;
  sellingPrice?: number;
  discount?: number;
  quantity?: number;
  size?: string;
  images?: string[];
  fullCardImages?: string[];
  fullCard?: ProductFullCardDTO;
  numRatings?: number;
  categoryName?: string;
  categoryId?: number;
  category2?: string;
  category3?: string;
};

export type CartItemDTO = {
  id: number;
  productId?: number;
  productName?: string;
  productImage?: string;
  size?: string;
  quantity: number;
  mrpPrice: number;
  sellingPrice: number;
};

export type CartResponse = {
  cartItems: CartItemDTO[];
  totalMrpPrice: number;
  totalSellingPrice: number;
  totalItem: number;
  discount: number;
  shippingCost: number;
  totalPrice: number;
};

export type Addresses = {
  id?: number;
  locality?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  phoneNumber?: string;
};

export type OrderItemDTO = {
  id: number;
  productId?: number;
  productName?: string;
  productImage?: string;
  size?: string;
  quantity: number;
  mrpPrice: number;
  sellingPrice: number;
};

export type OrderDTO = {
  id: number;
  orderId?: string;
  orderStatus?: OrderStatus;
  paymentStatus?: PaymentStatus;
  totalMrpPrice?: number;
  discount?: number;
  totalSellingPrice?: number;
  totalItem?: number;
  orderDate?: string;
  deliverDate?: string;
  orderItems?: OrderItemDTO[];
};

export type ReviewDTO = {
  id: number;
  reviewText?: string;
  rating?: number;
  productImages?: string[];
  productId?: number;
  productName?: string;
  userId?: number;
  userName?: string;
  createdAt?: string;
};

export type WishListDTO = {
  id: number;
  userId?: number;
  productId?: number;
  productName?: string;
  productImage?: string;
  productSellingPrice?: number;
};

export type PaymentResponse = {
  message?: string;
  payment_link_url?: string;
};

export type AccountPageFaqItem = {
  q?: string;
  a?: string;
};

export type AccountPageConfig = {
  title?: string;
  helpText?: string;
  emptyStateText?: string;
  faq?: AccountPageFaqItem[];
};
