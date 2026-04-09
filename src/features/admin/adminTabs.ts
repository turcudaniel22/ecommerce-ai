export const ADMIN_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'users', label: 'Users' },
  { id: 'sellers', label: 'Sellers' },
  { id: 'products', label: 'Products' },
  { id: 'orders', label: 'Orders' },
  { id: 'categories', label: 'Categories' },
  { id: 'home-categories', label: 'Home categories' },
  { id: 'deals', label: 'Deals' },
  { id: 'coupons', label: 'Coupons' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'home-page', label: 'Home page' },
  { id: 'collections', label: 'Collections' },
  { id: 'account-page', label: 'Account page' },
  { id: 'audit-logs', label: 'Audit logs' }
] as const;

export type AdminTab = (typeof ADMIN_TABS)[number]['id'];
