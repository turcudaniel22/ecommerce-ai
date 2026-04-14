import { useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../services/api';
import type { Category, CouponDTO, DealDTO, HomeCategory, HomeSection, HomeSectionType, MaisonSection, MaisonSectionType, OrderDTO, ProductDTO, User } from '../../types/backend';
import { useUsers } from '../../hooks/useUsers';

type AdminTab =
  | 'overview'
  | 'users'
  | 'products'
  | 'orders'
  | 'categories'
  | 'home-categories'
  | 'coupons'
  | 'tickets'
  | 'subscribers'
  | 'maison'
  | 'homepage';

type AdminDashboardProps = {
  isAdmin: boolean;
  onToast?: (message: string) => void;
  onProductsChanged?: () => void;
};

interface SupportTicket {
  id: number;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Subscriber {
  id: number;
  email: string;
}

const ADMIN_TABS: { id: AdminTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'users', label: 'Users' },
  { id: 'products', label: 'Products' },
  { id: 'orders', label: 'Orders' },
  { id: 'tickets', label: 'Tickets' },
  { id: 'subscribers', label: 'Subscribers' },
  { id: 'categories', label: 'Categories' },
  { id: 'home-categories', label: 'Home categories' },
  { id: 'coupons', label: 'Coupons' },
  { id: 'maison', label: 'Maison' },
  { id: 'homepage', label: 'Homepage' },
];

const HOME_SECTION_TYPES: HomeSectionType[] = ['HERO', 'GALLERY', 'TESTIMONIAL', 'LIFESTYLE', 'BRANDING', 'PROFILE'];
const MAISON_SECTION_TYPES: MaisonSectionType[] = ['HERO', 'MANIFESTO', 'CRAFT', 'STANDARD'];

const ACCOUNT_STATUS_OPTIONS = [
  'PENDING_VERIFICATION',
  'ACTIVE',
  'SUSPENDED',
  'DEACTIVATED',
  'BANNED',
  'CLOSED',
];

const ORDER_STATUS_OPTIONS = ['PENDING', 'PLACED', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCEL'];
const TICKET_STATUS_OPTIONS = ['PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

const HOME_CATEGORY_SECTIONS = ['GRID', 'SHOP_BY_CATEGORY', 'HAIR_CATEGORY', 'DEAL_CATEGORY', 'DEALS'];

const COUPON_TYPES = ['PERCENTAGE', 'FIXED_AMOUNT'];

const USER_ROLE_OPTIONS = ['ROLE_CUSTOMER', 'ROLE_SELLER', 'ROLE_ADMIN'];

const EMPTY_USERS: User[] = [];
const EMPTY_PRODUCTS: ProductDTO[] = [];
const EMPTY_ORDERS: OrderDTO[] = [];
const EMPTY_CATEGORIES: Category[] = [];
const EMPTY_HOME_CATEGORIES: HomeCategory[] = [];
const EMPTY_COUPONS: CouponDTO[] = [];
const EMPTY_TICKETS: SupportTicket[] = [];
const EMPTY_SUBSCRIBERS: Subscriber[] = [];
const EMPTY_MAISON_SECTIONS: MaisonSection[] = [];
const EMPTY_HOME_SECTIONS: HomeSection[] = [];

export function StatusBadge({ status }: { status: string }) {
  const getStatusClass = (s: string) => {
    const text = (s || '').toLowerCase();
    if (['active', 'completed', 'delivered', 'confirmed', 'placed', 'resolved'].includes(text)) return 'status-success';
    if (['pending', 'pending_verification', 'shipped', 'in_progress'].includes(text)) return 'status-warning';
    if (['suspended', 'deactivated', 'banned', 'closed', 'failed', 'cancel'].includes(text)) return 'status-error';
    return 'status-neutral';
  };

  return (
    <span className={`status-badge ${getStatusClass(status)}`}>
      {status ? status.replace(/_/g, ' ') : 'UNKNOWN'}
    </span>
  );
}

const unwrap = (data: any) => {
  if (data && typeof data === 'object' && 'content' in data && Array.isArray(data.content)) {
    return data.content;
  }
  return Array.isArray(data) ? data : [];
};

function AdminDashboard({ isAdmin, onToast, onProductsChanged }: AdminDashboardProps) {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isOverview = activeTab === 'overview';
  const isUsersTab = activeTab === 'users';
  const isProductsTab = activeTab === 'products';
  const isOrdersTab = activeTab === 'orders';
  const isCategoriesTab = activeTab === 'categories';
  const isHomeCategoriesTab = activeTab === 'home-categories';
  const isCouponsTab = activeTab === 'coupons';
  const isTicketsTab = activeTab === 'tickets';
  const isSubscribersTab = activeTab === 'subscribers';
  const isMaisonTab = activeTab === 'maison';
  const isHomepageTab = activeTab === 'homepage';

  const usersQuery = useUsers(isUsersTab || isOverview);
  const productsQuery = useQuery({
    queryKey: ['admin', 'products'],
    queryFn: async () => unwrap((await api.get('/api/admin/products')).data),
    enabled: isProductsTab || isOverview,
  });
  const ordersQuery = useQuery({
    queryKey: ['admin', 'orders'],
    queryFn: async () => unwrap((await api.get('/api/admin/orders')).data),
    enabled: isOrdersTab || isOverview,
  });
  const categoriesQuery = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: async () => unwrap((await api.get('/api/admin/categories')).data),
    enabled: isCategoriesTab || isOverview,
  });
  const homeCategoriesQuery = useQuery({
    queryKey: ['admin', 'home-categories'],
    queryFn: async () => unwrap((await api.get('/api/admin/home-categories')).data),
    enabled: isHomeCategoriesTab || isOverview,
  });
  const couponsQuery = useQuery({
    queryKey: ['coupons'],
    queryFn: async () => unwrap((await api.get('/api/coupons')).data),
    enabled: isCouponsTab || isOverview,
  });
  const ticketsQuery = useQuery({
    queryKey: ['admin', 'tickets'],
    queryFn: async () => unwrap((await api.get('/api/admin/support/tickets')).data),
    enabled: isTicketsTab || isOverview,
  });
  const subscribersQuery = useQuery({
    queryKey: ['admin', 'subscribers'],
    queryFn: async () => unwrap((await api.get('/api/admin/newsletter')).data),
    enabled: isSubscribersTab || isOverview,
  });
  const maisonSectionsQuery = useQuery({
    queryKey: ['admin', 'maison-sections'],
    queryFn: async () => unwrap((await api.get('/api/admin/maison/sections')).data),
    enabled: isMaisonTab || isOverview,
  });
  const homeSectionsQuery = useQuery({
    queryKey: ['admin', 'home-sections'],
    queryFn: async () => unwrap((await api.get('/api/admin/home/sections')).data),
    enabled: isHomepageTab || isOverview,
  });

  const users = usersQuery.data ?? EMPTY_USERS;
  const products = productsQuery.data ?? EMPTY_PRODUCTS;
  const orders = ordersQuery.data ?? EMPTY_ORDERS;
  const categories = categoriesQuery.data ?? EMPTY_CATEGORIES;
  const homeCategories = homeCategoriesQuery.data ?? EMPTY_HOME_CATEGORIES;
  const coupons = couponsQuery.data ?? EMPTY_COUPONS;
  const tickets = ticketsQuery.data ?? EMPTY_TICKETS;
  const subscribers = subscribersQuery.data ?? EMPTY_SUBSCRIBERS;
  const maisonSections = maisonSectionsQuery.data ?? EMPTY_MAISON_SECTIONS;
  const homeSections = homeSectionsQuery.data ?? EMPTY_HOME_SECTIONS;

  const [categoryForm, setCategoryForm] = useState({ name: '', categoryId: '', level: '', parentId: '' });
  const [categoryUpdate, setCategoryUpdate] = useState({ id: '', name: '', categoryId: '', level: '', parentId: '' });

  const [userForm, setUserForm] = useState({ fullName: '', email: '', password: '', role: USER_ROLE_OPTIONS[0] });
  const [userUpdate, setUserUpdate] = useState({ id: '', role: USER_ROLE_OPTIONS[0] });

  const [productForm, setProductForm] = useState({
    id: '',
    title: '',
    description: '',
    mrpPrice: '',
    sellingPrice: '',
    quantity: '',
    color: '',
    size: '15 ml',
    category: '',
    category2: '',
    category3: '',
    sellerId: '',
    images: '',
    fullCardImages: '',
    fullCard: {
      eyebrow: '',
      headline: '',
      body: '',
      videoUrl: '',
      videoThumbnail: '',
      topNotes: '',
      heartNotes: '',
      baseNotes: '',
      houseInsight: '',
      wearingRitual: '',
      collectionMessage: '',
    }
  });

  const [productUpdate, setProductUpdate] = useState({
    id: '',
    title: '',
    description: '',
    mrpPrice: '',
    sellingPrice: '',
    quantity: '',
    color: '',
    size: '',
    images: '',
    fullCardImages: '',
    fullCard: {
      eyebrow: '',
      headline: '',
      body: '',
      videoUrl: '',
      videoThumbnail: '',
      topNotes: '',
      heartNotes: '',
      baseNotes: '',
      houseInsight: '',
      wearingRitual: '',
      collectionMessage: '',
    }
  });

  const [homeCategoryForm, setHomeCategoryForm] = useState({
    name: '',
    image: '',
    categoryId: '',
    section: HOME_CATEGORY_SECTIONS[0],
  });
  const [homeCategoryUpdate, setHomeCategoryUpdate] = useState({ id: '', image: '', categoryId: '' });

  const [couponForm, setCouponForm] = useState({
    code: '',
    discountType: COUPON_TYPES[0],
    discountValue: '',
    minimumOrderAmount: '',
    usageLimit: '',
    expiryDate: '',
    active: true,
  });

  const [couponUpdate, setCouponUpdate] = useState({
    id: '',
    code: '',
    discountType: COUPON_TYPES[0],
    discountValue: '',
    minimumOrderAmount: '',
    usageLimit: '',
    expiryDate: '',
    active: true,
  });

  const [maisonForm, setMaisonForm] = useState({
    sectionType: MAISON_SECTION_TYPES[0],
    title: '',
    description: '',
    image: '',
    videoUrl: '',
    buttonText: '',
    displayOrder: '0',
  });

  const [maisonUpdate, setMaisonUpdate] = useState({
    id: '',
    sectionType: MAISON_SECTION_TYPES[0],
    title: '',
    description: '',
    image: '',
    videoUrl: '',
    buttonText: '',
    displayOrder: '0',
  });

  const [homeSectionForm, setHomeSectionForm] = useState({
    sectionType: HOME_SECTION_TYPES[0],
    title: '',
    subtitle: '',
    description: '',
    mainImage: '',
    videoUrl: '',
    productThumbnail: '',
    buttonText: '',
    buttonLink: '',
    displayOrder: '0',
  });

  const [homeSectionUpdate, setHomeSectionUpdate] = useState({
    id: '',
    sectionType: HOME_SECTION_TYPES[0],
    title: '',
    subtitle: '',
    description: '',
    mainImage: '',
    videoUrl: '',
    productThumbnail: '',
    buttonText: '',
    buttonLink: '',
    displayOrder: '0',
  });

  const metrics = useMemo(() => {
    return {
      users: users.length,
      products: products.length,
      orders: orders.length,
      tickets: tickets.length,
      categories: categories.length,
      homeCategories: homeCategories.length,
      coupons: coupons.length,
      subscribers: subscribers.length,
      maison: maisonSections.length,
      homepage: homeSections.length,
    };
  }, [users, products, orders, categories, homeCategories, coupons, tickets, subscribers, maisonSections, homeSections]);

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (typeof err === 'string') return err;
    if (err && typeof err === 'object') {
      const maybe = err as { message?: unknown; response?: { data?: unknown } };
      const responseData = maybe.response?.data;
      if (typeof responseData === 'string') return responseData;
      if (responseData && typeof responseData === 'object' && 'message' in responseData) {
        const message = (responseData as { message?: unknown }).message;
        if (typeof message === 'string') return message;
      }
      if (typeof maybe.message === 'string') return maybe.message;
    }
    return fallback;
  };

  const handleError = (err: unknown, fallback: string) => {
    const message = getErrorMessage(err, fallback);
    setActionError(message);
    onToast?.(typeof message === 'string' ? message : fallback);
  };

  const resolveError = (err: unknown, fallback: string) => (err ? getErrorMessage(err, fallback) : null);

  const queryLoading = isOverview
    ? usersQuery.isLoading ||
      productsQuery.isLoading ||
      ordersQuery.isLoading ||
      categoriesQuery.isLoading ||
      homeCategoriesQuery.isLoading ||
      couponsQuery.isLoading ||
      ticketsQuery.isLoading ||
      subscribersQuery.isLoading ||
      maisonSectionsQuery.isLoading ||
      homeSectionsQuery.isLoading
    : isUsersTab
    ? usersQuery.isLoading
    : isProductsTab
    ? productsQuery.isLoading
    : isOrdersTab
    ? ordersQuery.isLoading
    : isCategoriesTab
    ? categoriesQuery.isLoading
    : isHomeCategoriesTab
    ? homeCategoriesQuery.isLoading
    : isCouponsTab
    ? couponsQuery.isLoading
    : isTicketsTab
    ? ticketsQuery.isLoading
    : isSubscribersTab
    ? subscribersQuery.isLoading
    : isMaisonTab
    ? maisonSectionsQuery.isLoading
    : isHomepageTab
    ? homeSectionsQuery.isLoading
    : false;

  const queryError = isOverview
    ? resolveError(usersQuery.error, 'Failed to load users.') ||
      resolveError(productsQuery.error, 'Failed to load products.') ||
      resolveError(ordersQuery.error, 'Failed to load orders.') ||
      resolveError(categoriesQuery.error, 'Failed to load categories.') ||
      resolveError(homeCategoriesQuery.error, 'Failed to load home categories.') ||
      resolveError(couponsQuery.error, 'Failed to load coupons.') ||
      resolveError(ticketsQuery.error, 'Failed to load tickets.') ||
      resolveError(subscribersQuery.error, 'Failed to load subscribers.') ||
      resolveError(maisonSectionsQuery.error, 'Failed to load maison sections.') ||
      resolveError(homeSectionsQuery.error, 'Failed to load home sections.')
    : isUsersTab
    ? resolveError(usersQuery.error, 'Failed to load users.')
    : isProductsTab
    ? resolveError(productsQuery.error, 'Failed to load products.')
    : isOrdersTab
    ? resolveError(ordersQuery.error, 'Failed to load orders.')
    : isCategoriesTab
    ? resolveError(categoriesQuery.error, 'Failed to load categories.')
    : isHomeCategoriesTab
    ? resolveError(homeCategoriesQuery.error, 'Failed to load home categories.')
    : isCouponsTab
    ? resolveError(couponsQuery.error, 'Failed to load coupons.')
    : isTicketsTab
    ? resolveError(ticketsQuery.error, 'Failed to load tickets.')
    : isSubscribersTab
    ? resolveError(subscribersQuery.error, 'Failed to load subscribers.')
    : isMaisonTab
    ? resolveError(maisonSectionsQuery.error, 'Failed to load maison sections.')
    : isHomepageTab
    ? resolveError(homeSectionsQuery.error, 'Failed to load home sections.')
    : null;

  const loading = actionLoading || queryLoading;
  const error = queryError ?? actionError;

  useEffect(() => {
    setActionError(null);
  }, [activeTab]);

  useEffect(() => {
    if (queryError) {
      onToast?.(queryError);
    }
  }, [queryError, onToast]);

  const handleRefresh = () => {
    if (isOverview) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'home-categories'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'tickets'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'subscribers'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'maison-sections'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'home-sections'] });
      queryClient.invalidateQueries({ queryKey: ['coupons'] });
      return;
    }
    if (isUsersTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    } else if (isProductsTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    } else if (isOrdersTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
    } else if (isCategoriesTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    } else if (isHomeCategoriesTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'home-categories'] });
    } else if (isCouponsTab) {
      queryClient.invalidateQueries({ queryKey: ['coupons'] });
    } else if (isTicketsTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'tickets'] });
    } else if (isSubscribersTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'subscribers'] });
    } else if (isMaisonTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'maison-sections'] });
    } else if (isHomepageTab) {
      queryClient.invalidateQueries({ queryKey: ['admin', 'home-sections'] });
    }
  };

  const runAction = async (
    action: () => Promise<void>,
    successMessage: string,
    errorMessage: string,
    invalidate?: () => void
  ) => {
    setActionLoading(true);
    setActionError(null);
    try {
      await action();
      onToast?.(successMessage);
      invalidate?.();
    } catch (err) {
      handleError(err, errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  const handleProductDelete = (productId: number) =>
    runAction(
      () => api.delete(`/api/admin/products/${productId}`),
      'Product deleted.',
      'Failed to delete product.',
      () => {
        queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
        onProductsChanged?.();
      }
    );

  const handleOrderStatusUpdate = (orderId: number, status: string) =>
    runAction(
      () => api.patch(`/api/admin/orders/${orderId}/status`, null, { params: { status } }),
      'Order status updated.',
      'Failed to update order status.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] })
    );

  const handleTicketStatusUpdate = (ticketId: number, status: string) =>
    runAction(
      () => api.patch(`/api/admin/support/tickets/${ticketId}`, null, { params: { status } }),
      'Ticket status updated.',
      'Failed to update ticket status.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'tickets'] })
    );

  const handleUserDelete = (userId: number) =>
    runAction(
      () => api.delete(`/api/admin/users/${userId}`),
      'User deleted.',
      'Failed to delete user.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
    );

  const handleUpdateUser = () => {
    if (!userUpdate.id) return;
    runAction(
      () => api.put(`/api/admin/users/${userUpdate.id}`, { role: userUpdate.role }),
      'User role updated successfully.',
      'Failed to update user role.',
      () => {
        setUserUpdate({ id: '', role: USER_ROLE_OPTIONS[0] });
        queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      }
    );
  };

  const handleCreateUser = () => {
    runAction(
      () => api.post('/api/admin/users', userForm),
      'User created successfully.',
      'Failed to create user.',
      () => {
        setUserForm({ fullName: '', email: '', password: '', role: USER_ROLE_OPTIONS[0] });
        queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      }
    );
  };

  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, field: 'images' | 'fullCardImages' = 'images', isUpdate = false) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const response = await api.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = response.data.message;
      
      if (isUpdate) {
        setProductUpdate((prev) => ({
          ...prev,
          [field]: prev[field as keyof typeof prev] ? `${prev[field as keyof typeof prev]}, ${imageUrl}` : imageUrl,
        }));
      } else {
        setProductForm((prev) => ({
          ...prev,
          [field]: prev[field as keyof typeof prev] ? `${prev[field as keyof typeof prev]}, ${imageUrl}` : imageUrl,
        }));
      }

      onToast?.('Image uploaded successfully');
    } catch (err) {
      handleError(err, 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const updateProductFormField = (field: string, value: any) => {
    setProductForm((prev) => ({
      ...prev,
      fullCard: { ...prev.fullCard, [field]: value }
    }));
  };

  const updateProductUpdateField = (field: string, value: any) => {
    setProductUpdate((prev) => ({
      ...prev,
      fullCard: { ...prev.fullCard, [field]: value }
    }));
  };

  const handleCreateProduct = () => {
    runAction(
      () =>
        api.post('/api/admin/products', {
          id: productForm.id ? Number(productForm.id) : undefined,
          title: productForm.title,
          description: productForm.description,
          mrpPrice: Number(productForm.mrpPrice),
          sellingPrice: Number(productForm.sellingPrice),
          quantity: Number(productForm.quantity),
          color: productForm.color,
          images: productForm.images.split(',').map((s) => s.trim()).filter(Boolean),
          fullCardImages: productForm.fullCardImages.split(',').map((s) => s.trim()).filter(Boolean),
          categoryName: productForm.category,
          category2: productForm.category2,
          category3: productForm.category3,
          sellerId: Number(productForm.sellerId),
          size: productForm.size,
          fullCard: productForm.fullCard,
        }),
      'Product created successfully.',
      'Failed to create product.',
      () => {
        setProductForm({
          id: '',
          title: '',
          description: '',
          mrpPrice: '',
          sellingPrice: '',
          quantity: '',
          color: '',
          size: '15 ml',
          images: '',
          fullCardImages: '',
          category: '',
          category2: '',
          category3: '',
          sellerId: '',
          fullCard: {
            eyebrow: '',
            headline: '',
            body: '',
            videoUrl: '',
            videoThumbnail: '',
            topNotes: '',
            heartNotes: '',
            baseNotes: '',
            houseInsight: '',
            wearingRitual: '',
            collectionMessage: '',
          }
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
        onProductsChanged?.();
      }
    );
  };

  const handleUpdateProduct = () => {
    if (!productUpdate.id) return;
    runAction(
      () =>
        api.put(`/api/admin/products/${productUpdate.id}`, {
          title: productUpdate.title || undefined,
          description: productUpdate.description || undefined,
          mrpPrice: productUpdate.mrpPrice ? Number(productUpdate.mrpPrice) : undefined,
          sellingPrice: productUpdate.sellingPrice ? Number(productUpdate.sellingPrice) : undefined,
          quantity: productUpdate.quantity ? Number(productUpdate.quantity) : undefined,
          color: productUpdate.color || undefined,
          size: productUpdate.size || undefined,
          images: productUpdate.images ? productUpdate.images.split(',').map((s) => ({ imageUrl: s.trim() })).filter(img => img.imageUrl) : undefined,
          fullCardImages: productUpdate.fullCardImages ? productUpdate.fullCardImages.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
          fullCard: productUpdate.fullCard,
        }),
      'Product updated successfully.',
      'Failed to update product.',
      () => {
        setProductUpdate({
          id: '',
          title: '',
          description: '',
          mrpPrice: '',
          sellingPrice: '',
          quantity: '',
          color: '',
          size: '',
          images: '',
          fullCardImages: '',
          fullCard: {
            eyebrow: '',
            headline: '',
            body: '',
            videoUrl: '',
            videoThumbnail: '',
            topNotes: '',
            heartNotes: '',
            baseNotes: '',
            houseInsight: '',
            wearingRitual: '',
            collectionMessage: '',
          }
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
      }
    );
  };

  const handleCreateCategory = () =>
    runAction(
      () =>
        api.post('/api/admin/categories', {
          name: categoryForm.name,
          categoryId: categoryForm.categoryId,
          level: Number(categoryForm.level) || 1,
          parentCategory: categoryForm.parentId ? { id: Number(categoryForm.parentId) } : null,
        }),
      'Category created.',
      'Failed to create category.',
      () => {
        setCategoryForm({ name: '', categoryId: '', level: '', parentId: '' });
        queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
        queryClient.invalidateQueries({ queryKey: ['categories'] });
      }
    );

  const handleUpdateCategory = () => {
    if (!categoryUpdate.id) return;
    runAction(
      () =>
        api.put(`/api/admin/categories/${categoryUpdate.id}`, {
          name: categoryUpdate.name || undefined,
          categoryId: categoryUpdate.categoryId || undefined,
          level: categoryUpdate.level ? Number(categoryUpdate.level) : undefined,
          parentCategory: categoryUpdate.parentId ? { id: Number(categoryUpdate.parentId) } : undefined,
        }),
      'Category updated.',
      'Failed to update category.',
      () => {
        setCategoryUpdate({ id: '', name: '', categoryId: '', level: '', parentId: '' });
        queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
        queryClient.invalidateQueries({ queryKey: ['categories'] });
      }
    );
  };

  const handleDeleteCategory = (categoryId: number) =>
    runAction(
      () => api.delete(`/api/admin/categories/${categoryId}`),
      'Category deleted.',
      'Failed to delete category.',
      () => {
        queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
        queryClient.invalidateQueries({ queryKey: ['categories'] });
      }
    );

  const handleCreateHomeCategory = () =>
    runAction(
      () =>
        api.post('/api/admin/home-categories', {
          name: homeCategoryForm.name,
          image: homeCategoryForm.image,
          categoryId: homeCategoryForm.categoryId,
          section: homeCategoryForm.section,
        }),
      'Home category created.',
      'Failed to create home category.',
      () => {
        setHomeCategoryForm({ name: '', image: '', categoryId: '', section: HOME_CATEGORY_SECTIONS[0] });
        queryClient.invalidateQueries({ queryKey: ['admin', 'home-categories'] });
      }
    );

  const handleUpdateHomeCategory = () => {
    if (!homeCategoryUpdate.id) return;
    runAction(
      () =>
        api.put(`/api/admin/home-categories/${homeCategoryUpdate.id}`, {
          image: homeCategoryUpdate.image || undefined,
          categoryId: homeCategoryUpdate.categoryId || undefined,
        }),
      'Home category updated.',
      'Failed to update home category.',
      () => {
        setHomeCategoryUpdate({ id: '', image: '', categoryId: '' });
        queryClient.invalidateQueries({ queryKey: ['admin', 'home-categories'] });
      }
    );
  };

  const handleCreateCoupon = () =>
    runAction(
      () =>
        api.post('/api/admin/coupons', {
          code: couponForm.code,
          discountType: couponForm.discountType,
          discountValue: Number(couponForm.discountValue),
          minimumOrderAmount: Number(couponForm.minimumOrderAmount),
          usageLimit: couponForm.usageLimit ? Number(couponForm.usageLimit) : null,
          expiryDate: couponForm.expiryDate || null,
          active: couponForm.active,
        }),
      'Coupon created.',
      'Failed to create coupon.',
      () => {
        setCouponForm({
          code: '',
          discountType: COUPON_TYPES[0],
          discountValue: '',
          minimumOrderAmount: '',
          usageLimit: '',
          expiryDate: '',
          active: true,
        });
        queryClient.invalidateQueries({ queryKey: ['coupons'] });
      }
    );

  const handleUpdateCoupon = () => {
    if (!couponUpdate.id) return;
    runAction(
      () =>
        api.put(`/api/admin/coupons/${couponUpdate.id}`, {
          code: couponUpdate.code || undefined,
          discountType: couponUpdate.discountType,
          discountValue: couponUpdate.discountValue ? Number(couponUpdate.discountValue) : undefined,
          minimumOrderAmount: couponUpdate.minimumOrderAmount ? Number(couponUpdate.minimumOrderAmount) : undefined,
          usageLimit: couponUpdate.usageLimit ? Number(couponUpdate.usageLimit) : null,
          expiryDate: couponUpdate.expiryDate || null,
          active: couponUpdate.active,
        }),
      'Coupon updated.',
      'Failed to update coupon.',
      () => {
        setCouponUpdate({
          id: '',
          code: '',
          discountType: COUPON_TYPES[0],
          discountValue: '',
          minimumOrderAmount: '',
          usageLimit: '',
          expiryDate: '',
          active: true,
        });
        queryClient.invalidateQueries({ queryKey: ['coupons'] });
      }
    );
  };

  const handleDeleteCoupon = (couponId: number) =>
    runAction(
      () => api.delete(`/api/admin/coupons/${couponId}`),
      'Coupon deleted.',
      'Failed to delete coupon.',
      () => queryClient.invalidateQueries({ queryKey: ['coupons'] })
    );

  const handleSubscriberDelete = (id: number) =>
    runAction(
      () => api.delete(`/api/admin/newsletter/${id}`),
      'Subscriber removed.',
      'Failed to remove subscriber.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'subscribers'] })
    );

  const handleCreateMaisonSection = () =>
    runAction(
      () => api.post('/api/admin/maison/sections', { ...maisonForm, displayOrder: Number(maisonForm.displayOrder) }),
      'Maison section created.',
      'Failed to create section.',
      () => {
        setMaisonForm({
          sectionType: MAISON_SECTION_TYPES[0],
          title: '',
          description: '',
          image: '',
          videoUrl: '',
          buttonText: '',
          displayOrder: '0',
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'maison-sections'] });
      }
    );

  const handleUpdateMaisonSection = () => {
    if (!maisonUpdate.id) return;
    runAction(
      () => api.put(`/api/admin/maison/sections/${maisonUpdate.id}`, { ...maisonUpdate, displayOrder: Number(maisonUpdate.displayOrder) }),
      'Maison section updated.',
      'Failed to update section.',
      () => {
        setMaisonUpdate({
          id: '',
          sectionType: MAISON_SECTION_TYPES[0],
          title: '',
          description: '',
          image: '',
          videoUrl: '',
          buttonText: '',
          displayOrder: '0',
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'maison-sections'] });
      }
    );
  };

  const handleDeleteMaisonSection = (id: number) =>
    runAction(
      () => api.delete(`/api/admin/maison/sections/${id}`),
      'Maison section deleted.',
      'Failed to delete section.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'maison-sections'] })
    );

  const handleCreateHomeSection = () =>
    runAction(
      () => api.post('/api/admin/home/sections', { ...homeSectionForm, displayOrder: Number(homeSectionForm.displayOrder) }),
      'Home section created.',
      'Failed to create home section.',
      () => {
        setHomeSectionForm({
          sectionType: HOME_SECTION_TYPES[0],
          title: '',
          subtitle: '',
          description: '',
          mainImage: '',
          videoUrl: '',
          productThumbnail: '',
          buttonText: '',
          buttonLink: '',
          displayOrder: '0',
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'home-sections'] });
      }
    );

  const handleUpdateHomeSection = () => {
    if (!homeSectionUpdate.id) return;
    runAction(
      () => api.put(`/api/admin/home/sections/${homeSectionUpdate.id}`, { ...homeSectionUpdate, displayOrder: Number(homeSectionUpdate.displayOrder) }),
      'Home section updated.',
      'Failed to update home section.',
      () => {
        setHomeSectionUpdate({
          id: '',
          sectionType: HOME_SECTION_TYPES[0],
          title: '',
          subtitle: '',
          description: '',
          mainImage: '',
          videoUrl: '',
          productThumbnail: '',
          buttonText: '',
          buttonLink: '',
          displayOrder: '0',
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'home-sections'] });
      }
    );
  };

  const handleDeleteHomeSection = (id: number) =>
    runAction(
      () => api.delete(`/api/admin/home/sections/${id}`),
      'Home section deleted.',
      'Failed to delete home section.',
      () => queryClient.invalidateQueries({ queryKey: ['admin', 'home-sections'] })
    );

  if (!isAdmin) {
    return (
      <section className="admin-view">
        <div className="admin-hero">
          <p className="eyebrow">Admin access</p>
          <h2>Admin dashboard</h2>
          <p className="lede">Sign in with an admin account to manage users, orders, and promotions.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-view">
      <div className="admin-hero">
        <div>
          <p className="eyebrow">Admin</p>
          <h2>Command center</h2>
          <p className="lede">Manage your entire marketplace: users, inventory, orders, and promotions.</p>
        </div>
        <button className="ghost" onClick={handleRefresh}>
          Refresh
        </button>
      </div>

      <div className="admin-tabs">
        {ADMIN_TABS.map((tab) => (
          <button
            key={tab.id}
            className={`pill ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading && <div className="panel">Loading admin data...</div>}
      {error && <div className="panel admin-error">{error}</div>}

      {activeTab === 'overview' && (
        <div className="admin-grid">
          {Object.entries(metrics).map(([label, value]) => (
            <div key={label} className="admin-card">
              <p className="eyebrow">{label}</p>
              <h3>{value}</h3>
              <p className="mini">Active records</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Name</span>
              <span>Email</span>
              <span>Role</span>
              <span>Actions</span>
            </div>
            {users.map((user) => (
              <div 
                className={`admin-row ${userUpdate.id === String(user.id) ? 'active-row' : ''}`} 
                key={user.id}
                onClick={() => setUserUpdate({ id: String(user.id), role: user.role })}
                style={{ cursor: 'pointer' }}
              >
                <span>{user.id}</span>
                <span>{user.fullName || 'N/A'}</span>
                <span>{user.email}</span>
                <span>
                  <StatusBadge status={user.role.replace('ROLE_', '')} />
                </span>
                <span className="admin-actions">
                  <button 
                    className="ghost" 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserDelete(user.id);
                    }}
                  >
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create user</h3>
            <label>
              Full Name
              <input
                value={userForm.fullName}
                onChange={(e) => setUserForm((prev) => ({ ...prev, fullName: e.target.value }))}
                placeholder="Required"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Required"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={userForm.password}
                onChange={(e) => setUserForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Required"
              />
            </label>
            <label>
              Role
              <select
                value={userForm.role}
                onChange={(e) => setUserForm((prev) => ({ ...prev, role: e.target.value }))}
              >
                {USER_ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>
                    {role.replace('ROLE_', '')}
                  </option>
                ))}
              </select>
            </label>
            <button className="solid" onClick={handleCreateUser} disabled={!userForm.email || !userForm.password}>
              Create
            </button>

            <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #eee' }} />

            <h3>Update user</h3>
            <label>
              User ID
              <input
                type="number"
                readOnly
                value={userUpdate.id}
                placeholder="Click a user row to select"
              />
            </label>
            <label>
              Role
              <select
                value={userUpdate.role}
                onChange={(e) => setUserUpdate((prev) => ({ ...prev, role: e.target.value }))}
                disabled={!userUpdate.id}
              >
                {!userUpdate.id && <option value="">Select a user first</option>}
                {userUpdate.id && (
                  <>
                    <option value={userUpdate.role} disabled>Current: {userUpdate.role.replace('ROLE_', '')}</option>
                    {USER_ROLE_OPTIONS.filter(r => r !== userUpdate.role).map((role) => (
                      <option key={role} value={role}>
                        {role.replace('ROLE_', '')}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </label>
            <button 
              className="solid" 
              onClick={handleUpdateUser} 
              disabled={!userUpdate.id || (userUpdate.role === users.find(u => String(u.id) === userUpdate.id)?.role)}
            >
              Update
            </button>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Title</span>
              <span>Category</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Actions</span>
            </div>
            {products.map((product) => (
              <div 
                className={`admin-row ${productUpdate.id === String(product.id) ? 'active-row' : ''}`} 
                key={product.id}
                onClick={() => setProductUpdate({
                  id: String(product.id),
                  title: product.title,
                  description: product.description || '',
                  mrpPrice: String(product.mrpPrice),
                  sellingPrice: String(product.sellingPrice),
                  quantity: String(product.quantity || 0),
                  color: product.color || '',
                  size: product.size || '',
                  images: Array.isArray(product.images) ? product.images.join(', ') : '',
                  fullCardImages: Array.isArray(product.fullCardImages) ? product.fullCardImages.join(', ') : '',
                  fullCard: {
                    eyebrow: product.fullCard?.eyebrow || '',
                    headline: product.fullCard?.headline || '',
                    body: product.fullCard?.body || '',
                    videoUrl: product.fullCard?.videoUrl || '',
                    videoThumbnail: product.fullCard?.videoThumbnail || '',
                    topNotes: product.fullCard?.topNotes || '',
                    heartNotes: product.fullCard?.heartNotes || '',
                    baseNotes: product.fullCard?.baseNotes || '',
                    houseInsight: product.fullCard?.houseInsight || '',
                    wearingRitual: product.fullCard?.wearingRitual || '',
                    collectionMessage: product.fullCard?.collectionMessage || '',
                  }
                })}
                style={{ cursor: 'pointer' }}
              >
                <span>{product.id}</span>
                <span>{product.title}</span>
                <span>{product.categoryName || 'N/A'}</span>
                <span>${product.sellingPrice}</span>
                <span>{product.quantity ?? 'N/A'}</span>
                <span className="admin-actions">
                  <button 
                    className="ghost" 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProductDelete(product.id);
                    }}
                  >
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create product</h3>
            <label>
              Product ID
              <input
                type="number"
                value={productForm.id}
                onChange={(e) => setProductForm((prev) => ({ ...prev, id: e.target.value }))}
                placeholder="Enter custom ID"
              />
            </label>
            <label>
              Seller ID
              <input
                type="number"
                value={productForm.sellerId}
                onChange={(e) => setProductForm((prev) => ({ ...prev, sellerId: e.target.value }))}
                placeholder="Required"
              />
            </label>
            <label>
              Title
              <input
                value={productForm.title}
                onChange={(e) => setProductForm((prev) => ({ ...prev, title: e.target.value }))}
              />
            </label>
            <label>
              Short Description
              <textarea
                value={productForm.description}
                onChange={(e) => setProductForm((prev) => ({ ...prev, description: e.target.value }))}
              />
            </label>
            <label>
              Selling Price
              <input
                type="number"
                value={productForm.sellingPrice}
                onChange={(e) => setProductForm((prev) => ({ ...prev, sellingPrice: e.target.value }))}
              />
            </label>
            <label>
              MRP Price
              <input
                type="number"
                value={productForm.mrpPrice}
                onChange={(e) => setProductForm((prev) => ({ ...prev, mrpPrice: e.target.value }))}
              />
            </label>
            <label>
              Quantity
              <input
                type="number"
                value={productForm.quantity}
                onChange={(e) => setProductForm((prev) => ({ ...prev, quantity: e.target.value }))}
              />
            </label>
            <label>
              Size (e.g., 15 ml, 50 ml)
              <input
                value={productForm.size}
                onChange={(e) => setProductForm((prev) => ({ ...prev, size: e.target.value }))}
                placeholder="15 ml"
              />
            </label>
            <label>
              Categories (Level 1, 2, 3)
              <div style={{ display: 'flex', gap: '5px' }}>
                <input placeholder="L1" value={productForm.category} onChange={(e) => setProductForm(p => ({ ...p, category: e.target.value }))} />
                <input placeholder="L2" value={productForm.category2} onChange={(e) => setProductForm(p => ({ ...p, category2: e.target.value }))} />
                <input placeholder="L3" value={productForm.category3} onChange={(e) => setProductForm(p => ({ ...p, category3: e.target.value }))} />
              </div>
            </label>
            <label>
              Main Image URLs (comma separated)
              <input
                value={productForm.images}
                onChange={(e) => setProductForm((prev) => ({ ...prev, images: e.target.value }))}
              />
            </label>
            <label>
              Upload to Main Images
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'images', false)} 
                disabled={uploading}
              />
            </label>

            <label>
              Gallery Images (Full Card - comma separated)
              <input
                value={productForm.fullCardImages}
                onChange={(e) => setProductForm((prev) => ({ ...prev, fullCardImages: e.target.value }))}
              />
            </label>
            <label>
              Upload to Gallery
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'fullCardImages', false)} 
                disabled={uploading}
              />
              {uploading && <p className="mini">Uploading image...</p>}
            </label>

            <h4 style={{ margin: '20px 0 10px' }}>Full Card (Detailed View)</h4>
            <label>
              Eyebrow (e.g. A Modern Twist)
              <input 
                value={productForm.fullCard.eyebrow} 
                onChange={(e) => updateProductFormField('eyebrow', e.target.value)} 
              />
            </label>
            <label>
              Headline
              <input 
                value={productForm.fullCard.headline} 
                onChange={(e) => updateProductFormField('headline', e.target.value)} 
              />
            </label>
            <label>
              Body Description
              <textarea 
                style={{ minHeight: '100px' }} 
                value={productForm.fullCard.body} 
                onChange={(e) => updateProductFormField('body', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Top
              <input 
                value={productForm.fullCard.topNotes} 
                onChange={(e) => updateProductFormField('topNotes', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Heart
              <input 
                value={productForm.fullCard.heartNotes} 
                onChange={(e) => updateProductFormField('heartNotes', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Base
              <input 
                value={productForm.fullCard.baseNotes} 
                onChange={(e) => updateProductFormField('baseNotes', e.target.value)} 
              />
            </label>
            <label>
              Perfumer's Insight
              <textarea 
                style={{ minHeight: '100px' }} 
                value={productForm.fullCard.houseInsight} 
                onChange={(e) => updateProductFormField('houseInsight', e.target.value)} 
              />
            </label>
            <label>
              Video URL
              <input 
                value={productForm.fullCard.videoUrl} 
                onChange={(e) => updateProductFormField('videoUrl', e.target.value)} 
              />
            </label>
            <label>
              Video Thumbnail URL (Poster)
              <input 
                value={productForm.fullCard.videoThumbnail} 
                onChange={(e) => updateProductFormField('videoThumbnail', e.target.value)} 
              />
            </label>
            <label>
              Upload Video Thumbnail
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'fullCardImages', false)} 
                disabled={uploading}
              />
            </label>

            <button className="solid" onClick={handleCreateProduct}>
              Create
            </button>

            <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #eee' }} />

            <h3>Update product</h3>
            <label>
              Product ID (Selected)
              <input 
                type="number" 
                value={productUpdate.id} 
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, id: e.target.value }))}
                placeholder="Click a row or enter ID" 
              />
            </label>
            <label>
              Title
              <input
                value={productUpdate.title}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, title: e.target.value }))}
              />
            </label>
            <label>
              Selling Price
              <input
                type="number"
                value={productUpdate.sellingPrice}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, sellingPrice: e.target.value }))}
              />
            </label>
            <label>
              Quantity
              <input
                type="number"
                value={productUpdate.quantity}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, quantity: e.target.value }))}
              />
            </label>
            <label>
              Size (e.g., 15 ml, 50 ml)
              <input
                value={productUpdate.size}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, size: e.target.value }))}
                placeholder="15 ml"
              />
            </label>

            <label>
              Main Image URLs (comma separated)
              <input
                value={productUpdate.images}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, images: e.target.value }))}
              />
            </label>
            <label>
              Upload to Main Images
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'images', true)} 
                disabled={uploading}
              />
            </label>

            <label>
              Gallery Images (Full Card - comma separated)
              <input
                value={productUpdate.fullCardImages}
                onChange={(e) => setProductUpdate((prev) => ({ ...prev, fullCardImages: e.target.value }))}
              />
            </label>
            <label>
              Upload to Gallery
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'fullCardImages', true)} 
                disabled={uploading}
              />
              {uploading && <p className="mini">Uploading image...</p>}
            </label>

            <h4 style={{ margin: '20px 0 10px' }}>Full Card (Detailed View)</h4>
            <label>
              Eyebrow (e.g. A Modern Twist)
              <input 
                value={productUpdate.fullCard.eyebrow} 
                onChange={(e) => updateProductUpdateField('eyebrow', e.target.value)} 
              />
            </label>
            <label>
              Headline
              <input 
                value={productUpdate.fullCard.headline} 
                onChange={(e) => updateProductUpdateField('headline', e.target.value)} 
              />
            </label>
            <label>
              Body Description
              <textarea 
                style={{ minHeight: '100px' }} 
                value={productUpdate.fullCard.body} 
                onChange={(e) => updateProductUpdateField('body', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Top
              <input 
                value={productUpdate.fullCard.topNotes} 
                onChange={(e) => updateProductUpdateField('topNotes', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Heart
              <input 
                value={productUpdate.fullCard.heartNotes} 
                onChange={(e) => updateProductUpdateField('heartNotes', e.target.value)} 
              />
            </label>
            <label>
              Olfactive Notes: Base
              <input 
                value={productUpdate.fullCard.baseNotes} 
                onChange={(e) => updateProductUpdateField('baseNotes', e.target.value)} 
              />
            </label>
            <label>
              Perfumer's Insight
              <textarea 
                style={{ minHeight: '100px' }} 
                value={productUpdate.fullCard.houseInsight} 
                onChange={(e) => updateProductUpdateField('houseInsight', e.target.value)} 
              />
            </label>
            <label>
              Video URL
              <input 
                value={productUpdate.fullCard.videoUrl} 
                onChange={(e) => updateProductUpdateField('videoUrl', e.target.value)} 
              />
            </label>
            <label>
              Video Thumbnail URL (Poster)
              <input 
                value={productUpdate.fullCard.videoThumbnail} 
                onChange={(e) => updateProductUpdateField('videoThumbnail', e.target.value)} 
              />
            </label>
            <label>
              Upload Video Thumbnail
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleFileUpload(e, 'fullCardImages', true)} 
                disabled={uploading}
              />
            </label>

            <button className="ghost" onClick={handleUpdateProduct} disabled={!productUpdate.id}>
              Update
            </button>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="admin-table">
          <div className="admin-row admin-row-head">
            <span>ID</span>
            <span>Order</span>
            <span>Status</span>
            <span>Payment</span>
            <span>Total</span>
            <span>Actions</span>
          </div>
          {orders.map((order) => (
            <div className="admin-row" key={order.id}>
              <span>{order.id}</span>
              <span>{order.orderId}</span>
              <span>{order.orderStatus}</span>
              <span>{order.paymentStatus}</span>
              <span>${order.totalSellingPrice}</span>
              <span className="admin-actions">
                <select
                  defaultValue={order.orderStatus}
                  onChange={(e) => handleOrderStatusUpdate(order.id, e.target.value)}
                >
                  {ORDER_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tickets' && (
        <div className="admin-table">
          <div className="admin-row admin-row-head">
            <span>ID</span>
            <span>Client</span>
            <span>Message</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {tickets.map((ticket) => (
            <div className="admin-row" key={ticket.id}>
              <span data-label="ID">{ticket.id}</span>
              <span data-label="Client">
                <p style={{ fontWeight: '600', margin: 0 }}>{ticket.name}</p>
                <p style={{ fontSize: '10px', color: '#888', margin: 0 }}>{ticket.email}</p>
              </span>
              <span data-label="Message" style={{ flex: 2 }}>
                <p className="mini" style={{ fontStyle: 'italic' }}>"{ticket.message}"</p>
              </span>
              <span data-label="Status">
                <StatusBadge status={ticket.status} />
              </span>
              <span className="admin-actions">
                <select
                  defaultValue={ticket.status}
                  onChange={(e) => handleTicketStatusUpdate(ticket.id, e.target.value)}
                >
                  {TICKET_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.replace('_', ' ')}
                    </option>
                  ))}
                </select>
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Name</span>
              <span>Category Id</span>
              <span>Level</span>
              <span>Parent</span>
              <span>Actions</span>
            </div>
            {categories.map((category) => (
              <div className="admin-row" key={category.id}>
                <span>{category.id}</span>
                <span>{category.name}</span>
                <span>{category.categoryId}</span>
                <span>{category.level}</span>
                <span>{category.parentCategory?.id ?? 'N/A'}</span>
                <span className="admin-actions">
                  <button className="ghost" onClick={() => handleDeleteCategory(category.id)}>
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create category</h3>
            <label>
              Name
              <input
                value={categoryForm.name}
                onChange={(e) => setCategoryForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </label>
            <label>
              Category ID
              <input
                value={categoryForm.categoryId}
                onChange={(e) => setCategoryForm((prev) => ({ ...prev, categoryId: e.target.value }))}
              />
            </label>
            <label>
              Level
              <input
                type="number"
                value={categoryForm.level}
                onChange={(e) => setCategoryForm((prev) => ({ ...prev, level: e.target.value }))}
              />
            </label>
            <label>
              Parent category ID
              <input
                type="number"
                value={categoryForm.parentId}
                onChange={(e) => setCategoryForm((prev) => ({ ...prev, parentId: e.target.value }))}
              />
            </label>
            <button className="solid" onClick={handleCreateCategory}>
              Create
            </button>

            <h3>Update category</h3>
            <label>
              Category ID (DB id)
              <input
                type="number"
                value={categoryUpdate.id}
                onChange={(e) => setCategoryUpdate((prev) => ({ ...prev, id: e.target.value }))}
              />
            </label>
            <label>
              Name
              <input
                value={categoryUpdate.name}
                onChange={(e) => setCategoryUpdate((prev) => ({ ...prev, name: e.target.value }))}
              />
            </label>
            <label>
              Category ID
              <input
                value={categoryUpdate.categoryId}
                onChange={(e) => setCategoryUpdate((prev) => ({ ...prev, categoryId: e.target.value }))}
              />
            </label>
            <label>
              Level
              <input
                type="number"
                value={categoryUpdate.level}
                onChange={(e) => setCategoryUpdate((prev) => ({ ...prev, level: e.target.value }))}
              />
            </label>
            <label>
              Parent category ID
              <input
                type="number"
                value={categoryUpdate.parentId}
                onChange={(e) => setCategoryUpdate((prev) => ({ ...prev, parentId: e.target.value }))}
              />
            </label>
            <button className="ghost" onClick={handleUpdateCategory}>
              Update
            </button>
          </div>
        </div>
      )}

      {activeTab === 'home-categories' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Name</span>
              <span>CategoryId</span>
              <span>Section</span>
              <span>Image</span>
            </div>
            {homeCategories.map((home) => (
              <div className="admin-row" key={home.id}>
                <span>{home.id}</span>
                <span>{home.name}</span>
                <span>{home.categoryId}</span>
                <span>{home.section}</span>
                <span className="admin-inline">{home.image ? 'Yes' : 'N/A'}</span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create home category</h3>
            <label>
              Name
              <input
                value={homeCategoryForm.name}
                onChange={(e) => setHomeCategoryForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </label>
            <label>
              Image URL
              <input
                value={homeCategoryForm.image}
                onChange={(e) => setHomeCategoryForm((prev) => ({ ...prev, image: e.target.value }))}
              />
            </label>
            <label>
              Category ID
              <input
                value={homeCategoryForm.categoryId}
                onChange={(e) => setHomeCategoryForm((prev) => ({ ...prev, categoryId: e.target.value }))}
              />
            </label>
            <label>
              Section
              <select
                value={homeCategoryForm.section}
                onChange={(e) => setHomeCategoryForm((prev) => ({ ...prev, section: e.target.value }))}
              >
                {HOME_CATEGORY_SECTIONS.map((section) => (
                  <option key={section} value={section}>
                    {section}
                  </option>
                ))}
              </select>
            </label>
            <button className="solid" onClick={handleCreateHomeCategory}>
              Create
            </button>

            <h3>Update home category</h3>
            <label>
              Home category ID
              <input
                type="number"
                value={homeCategoryUpdate.id}
                onChange={(e) => setHomeCategoryUpdate((prev) => ({ ...prev, id: e.target.value }))}
              />
            </label>
            <label>
              Image URL
              <input
                value={homeCategoryUpdate.image}
                onChange={(e) => setHomeCategoryUpdate((prev) => ({ ...prev, image: e.target.value }))}
              />
            </label>
            <label>
              Category ID
              <input
                value={homeCategoryUpdate.categoryId}
                onChange={(e) => setHomeCategoryUpdate((prev) => ({ ...prev, categoryId: e.target.value }))}
              />
            </label>
            <button className="ghost" onClick={handleUpdateHomeCategory}>
              Update
            </button>
          </div>
        </div>
      )}

      {activeTab === 'coupons' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Code</span>
              <span>Type</span>
              <span>Value</span>
              <span>Usage</span>
              <span>Active</span>
              <span>Actions</span>
            </div>
            {coupons.map((coupon) => (
              <div className="admin-row" key={coupon.id}>
                <span>{coupon.id}</span>
                <span>{coupon.code}</span>
                <span>{coupon.discountType}</span>
                <span>{coupon.discountValue}</span>
                <span>
                  {coupon.usageCount}/{coupon.usageLimit ?? 'Unlimited'}
                </span>
                <span>{coupon.active ? 'Yes' : 'No'}</span>
                <span className="admin-actions">
                  <button className="ghost" onClick={() => handleDeleteCoupon(coupon.id)}>
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create coupon</h3>
            <label>
              Code
              <input
                value={couponForm.code}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, code: e.target.value }))}
              />
            </label>
            <label>
              Discount type
              <select
                value={couponForm.discountType}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, discountType: e.target.value }))}
              >
                {COUPON_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Discount value
              <input
                type="number"
                value={couponForm.discountValue}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, discountValue: e.target.value }))}
              />
            </label>
            <label>
              Minimum order amount
              <input
                type="number"
                value={couponForm.minimumOrderAmount}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, minimumOrderAmount: e.target.value }))}
              />
            </label>
            <label>
              Usage limit
              <input
                type="number"
                value={couponForm.usageLimit}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, usageLimit: e.target.value }))}
              />
            </label>
            <label>
              Expiry date
              <input
                type="date"
                value={couponForm.expiryDate}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, expiryDate: e.target.value }))}
              />
            </label>
            <label className="admin-toggle">
              <input
                type="checkbox"
                checked={couponForm.active}
                onChange={(e) => setCouponForm((prev) => ({ ...prev, active: e.target.checked }))}
              />
              Active
            </label>
            <button className="solid" onClick={handleCreateCoupon}>
              Create
            </button>

            <h3>Update coupon</h3>
            <label>
              Coupon ID
              <input
                type="number"
                value={couponUpdate.id}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, id: e.target.value }))}
              />
            </label>
            <label>
              Code
              <input
                value={couponUpdate.code}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, code: e.target.value }))}
              />
            </label>
            <label>
              Discount type
              <select
                value={couponUpdate.discountType}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, discountType: e.target.value }))}
              >
                {COUPON_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Discount value
              <input
                type="number"
                value={couponUpdate.discountValue}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, discountValue: e.target.value }))}
              />
            </label>
            <label>
              Minimum order amount
              <input
                type="number"
                value={couponUpdate.minimumOrderAmount}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, minimumOrderAmount: e.target.value }))}
              />
            </label>
            <label>
              Usage limit
              <input
                type="number"
                value={couponUpdate.usageLimit}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, usageLimit: e.target.value }))}
              />
            </label>
            <label>
              Expiry date
              <input
                type="date"
                value={couponUpdate.expiryDate}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, expiryDate: e.target.value }))}
              />
            </label>
            <label className="admin-toggle">
              <input
                type="checkbox"
                checked={couponUpdate.active}
                onChange={(e) => setCouponUpdate((prev) => ({ ...prev, active: e.target.checked }))}
              />
              Active
            </label>
            <button className="ghost" onClick={handleUpdateCoupon}>
              Update
            </button>
          </div>
        </div>
      )}

      {activeTab === 'subscribers' && (
        <div className="admin-table">
          <div className="admin-row admin-row-head">
            <span>ID</span>
            <span>Email Address</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {subscribers.map((sub) => (
            <div className="admin-row" key={sub.id}>
              <span>{sub.id}</span>
              <span style={{ fontWeight: '500' }}>{sub.email}</span>
              <span>
                <StatusBadge status="ACTIVE" />
              </span>
              <span className="admin-actions">
                <button className="ghost" onClick={() => handleSubscriberDelete(sub.id)}>
                  Unsubscribe
                </button>
              </span>
            </div>
          ))}
          {subscribers.length === 0 && (
            <div className="panel" style={{ textAlign: 'center', padding: '4rem' }}>
              No subscribers found in the Atelier Circle.
            </div>
          )}
        </div>
      )}

      {activeTab === 'maison' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Type</span>
              <span>Title</span>
              <span>Order</span>
              <span>Actions</span>
            </div>
            {maisonSections.map((sec) => (
              <div 
                className={`admin-row ${maisonUpdate.id === String(sec.id) ? 'active-row' : ''}`} 
                key={sec.id}
                onClick={() => setMaisonUpdate({
                  id: String(sec.id),
                  sectionType: sec.sectionType,
                  title: sec.title || '',
                  description: sec.description || '',
                  image: sec.image || '',
                  videoUrl: sec.videoUrl || '',
                  buttonText: sec.buttonText || '',
                  displayOrder: String(sec.displayOrder || 0),
                })}
                style={{ cursor: 'pointer' }}
              >
                <span>{sec.id}</span>
                <span>{sec.sectionType}</span>
                <span>{sec.title || 'N/A'}</span>
                <span>{sec.displayOrder}</span>
                <span className="admin-actions">
                  <button className="ghost" onClick={(e) => { e.stopPropagation(); handleDeleteMaisonSection(sec.id); }}>
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Create Maison Section</h3>
            <p className="mini" style={{ marginBottom: '20px' }}>Use sections to build the editorial story. Type HERO will be the top split-screen.</p>
            <label>
              Section Type
              <select
                value={maisonForm.sectionType}
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, sectionType: e.target.value as MaisonSectionType }))}
              >
                {MAISON_SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Editorial Title
              <input 
                value={maisonForm.title} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, title: e.target.value }))} 
                placeholder="e.g. The Artiscentia Manifesto"

              />
            </label>
            <label>
              Narrative Description
              <textarea 
                value={maisonForm.description} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, description: e.target.value }))} 
                placeholder="The deep story behind this section..."
              />
            </label>
            <label>
              Cover Image URL
              <input 
                value={maisonForm.image} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, image: e.target.value }))} 
                placeholder="Link to high-res JPG/PNG"
              />
            </label>
            <label>
              Background Video URL (Hero only)
              <input 
                value={maisonForm.videoUrl} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, videoUrl: e.target.value }))} 
                placeholder="Direct link to MP4"
              />
            </label>
            <label>
              Call to Action Text
              <input 
                value={maisonForm.buttonText} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, buttonText: e.target.value }))} 
                placeholder="e.g. Discover The Craft"
              />
            </label>
            <label>
              Display Priority (0 = highest)
              <input 
                type="number" 
                value={maisonForm.displayOrder} 
                onChange={(e) => setMaisonForm((prev) => ({ ...prev, displayOrder: e.target.value }))} 
              />
            </label>
            <button className="solid" onClick={handleCreateMaisonSection}>Create Section</button>

            <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #eee' }} />

            <h3>Update Maison Section</h3>
            <label>
              ID (Locked)
              <input type="number" readOnly value={maisonUpdate.id} placeholder="Select a row above" />
            </label>
            <label>
              Section Type
              <select
                value={maisonUpdate.sectionType}
                onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, sectionType: e.target.value as MaisonSectionType }))}
              >
                {MAISON_SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Editorial Title
              <input value={maisonUpdate.title} onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, title: e.target.value }))} />
            </label>
            <label>
              Narrative Description
              <textarea value={maisonUpdate.description} onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, description: e.target.value }))} />
            </label>
            <label>
              Cover Image URL
              <input value={maisonUpdate.image} onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, image: e.target.value }))} />
            </label>
            <label>
              Background Video URL
              <input value={maisonUpdate.videoUrl} onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, videoUrl: e.target.value }))} />
            </label>
            <label>
              Call to Action Text
              <input value={maisonUpdate.buttonText} onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, buttonText: e.target.value }))} />
            </label>
            <label>
              Display Priority
              <input 
                type="number" 
                value={maisonUpdate.displayOrder} 
                onChange={(e) => setMaisonUpdate((prev) => ({ ...prev, displayOrder: e.target.value }))} 
              />
            </label>
            <button className="solid" onClick={handleUpdateMaisonSection} disabled={!maisonUpdate.id}>Apply Changes</button>
          </div>
        </div>
      )}

      {activeTab === 'homepage' && (
        <div className="admin-split">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Type</span>
              <span>Title</span>
              <span>Priority</span>
              <span>Actions</span>
            </div>
            {homeSections.map((sec) => (
              <div 
                className={`admin-row ${homeSectionUpdate.id === String(sec.id) ? 'active-row' : ''}`} 
                key={sec.id}
                onClick={() => setHomeSectionUpdate({
                  id: String(sec.id),
                  sectionType: sec.sectionType,
                  title: sec.title || '',
                  subtitle: sec.subtitle || '',
                  description: sec.description || '',
                  mainImage: sec.mainImage || '',
                  videoUrl: sec.videoUrl || '',
                  productThumbnail: sec.productThumbnail || '',
                  buttonText: sec.buttonText || '',
                  buttonLink: sec.buttonLink || '',
                  displayOrder: String(sec.displayOrder || 0),
                })}
                style={{ cursor: 'pointer' }}
              >
                <span>{sec.id}</span>
                <span>{sec.sectionType}</span>
                <span>{sec.title || 'N/A'}</span>
                <span>{sec.displayOrder}</span>
                <span className="admin-actions">
                  <button className="ghost" onClick={(e) => { e.stopPropagation(); handleDeleteHomeSection(sec.id); }}>
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
          <div className="admin-form">
            <h3>Configure Homepage Section</h3>
            <p className="mini" style={{ marginBottom: '20px' }}>Build your luxury storefront. HERO type is full-screen entrance.</p>
            
            <label>
              Section Type
              <select
                value={homeSectionForm.sectionType}
                onChange={(e) => setHomeSectionForm((prev) => ({ ...prev, sectionType: e.target.value as HomeSectionType }))}
              >
                {HOME_SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>

            <label>
              Title (e.g. ARTISCENTIA)
              <input value={homeSectionForm.title} onChange={(e) => setHomeSectionForm(p => ({ ...p, title: e.target.value }))} />
            </label>

            <label>
              Subtitle / Tagline
              <input value={homeSectionForm.subtitle} onChange={(e) => setHomeSectionForm(p => ({ ...p, subtitle: e.target.value }))} placeholder="The slogan or influencer name" />
            </label>

            <label>
              Description / Quote
              <textarea value={homeSectionForm.description} onChange={(e) => setHomeSectionForm(p => ({ ...p, description: e.target.value }))} />
            </label>

            <label>
              Main Visual (Celeb / Lifestyle Image URL)
              <input value={homeSectionForm.mainImage} onChange={(e) => setHomeSectionForm(p => ({ ...p, mainImage: e.target.value }))} />
            </label>

            <label>
              Background Video URL
              <input value={homeSectionForm.videoUrl} onChange={(e) => setHomeSectionForm(p => ({ ...p, videoUrl: e.target.value }))} />
            </label>

            <label>
              Product Visual (Perfume Bottle Image URL)
              <input value={homeSectionForm.productThumbnail} onChange={(e) => setHomeSectionForm(p => ({ ...p, productThumbnail: e.target.value }))} />
            </label>

            <label>
              Button Text
              <input value={homeSectionForm.buttonText} onChange={(e) => setHomeSectionForm(p => ({ ...p, buttonText: e.target.value }))} />
            </label>

            <label>
              Button Link (e.g. /collection)
              <input value={homeSectionForm.buttonLink} onChange={(e) => setHomeSectionForm(p => ({ ...p, buttonLink: e.target.value }))} />
            </label>

            <label>
              Display Priority
              <input type="number" value={homeSectionForm.displayOrder} onChange={(e) => setHomeSectionForm(p => ({ ...p, displayOrder: e.target.value }))} />
            </label>

            <button className="solid" onClick={handleCreateHomeSection}>Create Homepage Section</button>

            <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #eee' }} />

            <h3>Update Section</h3>
            <label>
              ID (Locked)
              <input type="number" readOnly value={homeSectionUpdate.id} placeholder="Select a row" />
            </label>
            <label>
              Section Type
              <select
                value={homeSectionUpdate.sectionType}
                onChange={(e) => setHomeSectionUpdate(p => ({ ...p, sectionType: e.target.value as HomeSectionType }))}
              >
                {HOME_SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Title
              <input value={homeSectionUpdate.title} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, title: e.target.value }))} />
            </label>
            <label>
              Subtitle
              <input value={homeSectionUpdate.subtitle} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, subtitle: e.target.value }))} />
            </label>
            <label>
              Description
              <textarea value={homeSectionUpdate.description} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, description: e.target.value }))} />
            </label>
            <label>
              Main Visual URL
              <input value={homeSectionUpdate.mainImage} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, mainImage: e.target.value }))} />
            </label>
            <label>
              Video URL
              <input value={homeSectionUpdate.videoUrl} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, videoUrl: e.target.value }))} />
            </label>
            <label>
              Product Visual URL
              <input value={homeSectionUpdate.productThumbnail} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, productThumbnail: e.target.value }))} />
            </label>
            <label>
              Button Text
              <input value={homeSectionUpdate.buttonText} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, buttonText: e.target.value }))} />
            </label>
            <label>
              Button Link
              <input value={homeSectionUpdate.buttonLink} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, buttonLink: e.target.value }))} />
            </label>
            <label>
              Display Priority
              <input type="number" value={homeSectionUpdate.displayOrder} onChange={(e) => setHomeSectionUpdate(p => ({ ...p, displayOrder: e.target.value }))} />
            </label>
            <button className="solid" onClick={handleUpdateHomeSection} disabled={!homeSectionUpdate.id}>Update Section</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminDashboard;
