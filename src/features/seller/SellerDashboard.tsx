import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../../services/api'
import type { ProductDTO, ProductFullCard, PaginatedResponse } from '../../types/backend'
import { StatusBadge } from '../admin/AdminDashboard'

export const SELLER_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'products', label: 'Products' },
  { id: 'orders', label: 'Orders' },
  { id: 'profile', label: 'Profile' },
  { id: 'reports', label: 'Reports' }
] as const

export type SellerTab = (typeof SELLER_TABS)[number]['id']

interface SellerProfile {
  id: number
  sellerName: string
  email: string
  phoneNumber: string
  GSTIN: string
  businessName: string
  businessEmail: string
  businessMobile: string
  businessAddress: string
  logo: string
  banner: string
  accountNumber: string
  accountHolderName: string
  ifsCode: string
  pickupAddress: {
    address: string
    city: string
    state: string
    pinCode: string
    phoneNumber: string
  }
  accountStatus: string
}

interface SellerReport {
  totalEarnings: number
  totalOrders: number
  totalRefunds: number
  activeProducts: number
}

interface Order {
  id: number;
  orderId: string;
  orderDate: string;
  orderStatus: string;
  totalSellingPrice: number;
}

interface PaginatedContent<T> extends Array<T> {
  _pagination?: PaginatedResponse<T>
}

type SellerDashboardProps = {
  onToast?: (message: string) => void
  onProductsChanged?: () => void
}

type FullCardForm = {
  eyebrow: string
  headline: string
  body: string
  videoUrl: string
  topNotes: string
  heartNotes: string
  baseNotes: string
  houseInsight: string
  wearingRitual: string
  collectionMessage: string
}

const ORDER_STATUS_OPTIONS = ['PENDING', 'PLACED', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCEL']

const createEmptyFullCardForm = (): FullCardForm => ({
  eyebrow: '',
  headline: '',
  body: '',
  videoUrl: '',
  topNotes: '',
  heartNotes: '',
  baseNotes: '',
  houseInsight: '',
  wearingRitual: '',
  collectionMessage: ''
})

const normalizeArray = <T,>(data: PaginatedContent<T> | undefined | null): T[] => (Array.isArray(data) ? data : [])
const normalizeRecord = <T,>(data: T | undefined | null): T => (data && typeof data === 'object' ? data : ({} as T))

const ACCENT_PALETTE = ['#7ed6c4', '#8bd2ff', '#f2d27c', '#f5b6a3', '#a78bfa', '#5eead4']

type MetricEntry = {
  key: string
  label: string
  value: string | number
  numericValue: number
  accent?: string
}

function SellerDashboard({ onToast, onProductsChanged }: SellerDashboardProps) {
  const { tab: tabParam } = useParams<{ tab: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [actionLoading, setActionLoading] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  const [profileSeeded, setProfileSeeded] = useState(false)
  const [page, setPage] = useState(0)
  const pageSize = 10

  const activeTab: SellerTab = (tabParam as SellerTab) || 'overview'
  const isOverview = activeTab === 'overview'
  const isProductsTab = activeTab === 'products'
  const isOrdersTab = activeTab === 'orders'
  const isProfileTab = activeTab === 'profile'
  const isReportsTab = activeTab === 'reports'

  useEffect(() => {
    setPage(0)
  }, [activeTab])

  const handleTabSelect = (tab: SellerTab) => {
    navigate(`/seller/${tab}`)
  }

  const productsQuery = useQuery<PaginatedContent<ProductDTO>>({
    queryKey: ['seller', 'products', page],
    queryFn: async () => (await api.get<PaginatedContent<ProductDTO>>('/api/seller/products', { params: { page, size: pageSize } })).data,
    enabled: isProductsTab || isOverview
  })

  const ordersQuery = useQuery<PaginatedContent<Order>>({
    queryKey: ['seller', 'orders', page],
    queryFn: async () => (await api.get<PaginatedContent<Order>>('/api/seller/orders', { params: { page, size: pageSize } })).data,
    enabled: isOrdersTab || isOverview
  })

  const profileQuery = useQuery<SellerProfile>({
    queryKey: ['seller', 'profile'],
    queryFn: async () => (await api.get<SellerProfile>('/api/seller/profile')).data ?? {},
    enabled: isProfileTab || isOverview
  })

  const reportQuery = useQuery<SellerReport>({
    queryKey: ['seller', 'report'],
    queryFn: async () => (await api.get<SellerReport>('/api/seller/report')).data ?? {},
    enabled: isReportsTab || isOverview
  })

  const products = useMemo(
    () => normalizeArray<ProductDTO>(productsQuery.data),
    [productsQuery.data]
  )

  const Pagination = ({ totalPages }: { totalPages: number }) => {
    if (totalPages <= 1) return null
    return (
      <div className="admin-pagination" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'center' }}>
        <button className="ghost" onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>Prev</button>
        <span style={{ alignSelf: 'center' }}>Page {page + 1} of {totalPages}</span>
        <button className="ghost" onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1}>Next</button>
      </div>
    )
  }

  const profileData = useMemo(
    () => normalizeRecord<SellerProfile>(profileQuery.data),
    [profileQuery.data]
  )
  const reportData = useMemo(
    () => normalizeRecord<SellerReport>(reportQuery.data),
    [reportQuery.data]
  )

  const sellerName = profileData.sellerName || 'Seller'

  const [productForm, setProductForm] = useState({
    title: '',
    description: '',
    mrpPrice: '',
    sellingPrice: '',
    discount: '',
    quantity: '',
    size: '',
    categoryId: '',
    categoryName: '',
    category2: '',
    category3: '',
    fullCardImages: '',
    fullCard: createEmptyFullCardForm()
  })

  const [productImages, setProductImages] = useState<string[]>([])

  const [productUpdate, setProductUpdate] = useState({
    id: '',
    title: '',
    description: '',
    mrpPrice: '',
    sellingPrice: '',
    discount: '',
    quantity: '',
    size: '',
    categoryId: '',
    categoryName: '',
    category2: '',
    category3: '',
    fullCardImages: '',
    fullCard: createEmptyFullCardForm()
  })

  const [productUpdateImages, setProductUpdateImages] = useState<string[]>([])

  const [profileForm, setProfileForm] = useState({
    sellerName: '',
    email: '',
    mobile: '',
    gstin: '',
    businessName: '',
    businessEmail: '',
    businessMobile: '',
    businessAddress: '',
    logoUrl: '',
    bannerUrl: '',
    bankAccountNumber: '',
    bankHolderName: '',
    bankIfscCode: '',
    pickupAddress: '',
    pickupCity: '',
    pickupState: '',
    pickupPincode: '',
    pickupMobile: ''
  })

  useEffect(() => {
    if (profileSeeded || !profileQuery.data) return
    const p = profileQuery.data
    setProfileForm({
      sellerName: p.sellerName || '',
      email: p.email || '',
      mobile: p.phoneNumber || '',
      gstin: p.GSTIN || '',
      businessName: p.businessName || '',
      businessEmail: p.businessEmail || '',
      businessMobile: p.businessMobile || '',
      businessAddress: p.businessAddress || '',
      logoUrl: p.logo || '',
      bannerUrl: p.banner || '',
      bankAccountNumber: p.accountNumber || '',
      bankHolderName: p.accountHolderName || '',
      bankIfscCode: p.ifsCode || '',
      pickupAddress: p.pickupAddress?.address || '',
      pickupCity: p.pickupAddress?.city || '',
      pickupState: p.pickupAddress?.state || '',
      pickupPincode: p.pickupAddress?.pinCode || '',
      pickupMobile: p.pickupAddress?.phoneNumber || ''
    })
    setProfileSeeded(true)
  }, [profileSeeded, profileQuery.data])

  const metricEntries: MetricEntry[] = useMemo(() => {
    const entries: MetricEntry[] = []
    if (reportData.totalEarnings !== undefined) {
      entries.push({
        key: 'earnings',
        label: 'Total earnings',
        value: `$${reportData.totalEarnings.toLocaleString()}`,
        numericValue: reportData.totalEarnings
      })
    }
    if (reportData.totalOrders !== undefined) {
      entries.push({
        key: 'orders',
        label: 'Total orders',
        value: reportData.totalOrders,
        numericValue: reportData.totalOrders
      })
    }
    if (reportData.activeProducts !== undefined) {
      entries.push({
        key: 'products',
        label: 'Active products',
        value: reportData.activeProducts,
        numericValue: reportData.activeProducts
      })
    }
    if (reportData.totalRefunds !== undefined) {
      entries.push({
        key: 'refunds',
        label: 'Total refunds',
        value: `$${reportData.totalRefunds.toLocaleString()}`,
        numericValue: reportData.totalRefunds
      })
    }
    return entries
  }, [reportData])

  const numericMetrics = metricEntries.filter((m) => typeof m.numericValue === 'number')

  const fallbackPrimaryStats: MetricEntry[] = useMemo(
    () => {
      const paginated = (productsQuery.data as any)?._pagination as PaginatedResponse<unknown> | undefined;
      const count = paginated?.totalElements ?? products.length;
      return [
        { key: 'earnings', label: 'Earnings', value: '$0', numericValue: 0 },
        { key: 'orders', label: 'Orders', value: 0, numericValue: 0 },
        { key: 'products', label: 'Products', value: count, numericValue: count },
        { key: 'customers', label: 'Customers', value: 0, numericValue: 0 }
      ];
    },
    [products.length, productsQuery.data]
  )

  const primaryStats = useMemo(() => {
    const used = new Set<string>()
    const pick = (tokens: string[]) => {
      const entry = numericMetrics.find((item) =>
        tokens.some((token) => item.key.toLowerCase().includes(token))
      )
      if (!entry) return null
      used.add(entry.key)
      return entry
    }

    const picked = [
      pick(['sale', 'revenue', 'earning', 'income']),
      pick(['order']),
      pick(['product']),
      pick(['customer', 'buyer', 'user'])
    ].filter((entry): entry is MetricEntry => Boolean(entry))

    const fillers = numericMetrics.filter((entry) => !used.has(entry.key)).slice(0, 4 - picked.length)

    const stats = [...picked, ...fillers]
    fallbackPrimaryStats.forEach((fallback) => {
      if (stats.length >= 4) return
      if (!stats.some((entry) => entry.key === fallback.key)) {
        stats.push(fallback)
      }
    })

    return stats.map((entry, index) => ({
      ...entry,
      accent: ACCENT_PALETTE[index % ACCENT_PALETTE.length]
    }))
  }, [numericMetrics, fallbackPrimaryStats])

  const maxPrimaryValue = Math.max(
    1,
    ...primaryStats.map((entry) => entry.numericValue ?? 0)
  )

  const formatValue = (value: string | number) =>
    typeof value === 'number' ? value.toLocaleString() : value

  const percentOfMax = (value: number | null) =>
    value !== null ? Math.round((value / maxPrimaryValue) * 100) : 0

  const getErrorMessage = (err: unknown, fallback: string) => {
    if (typeof err === 'string') return err
    if (err && typeof err === 'object') {
      const maybe = err as { message?: unknown; response?: { data?: unknown } }
      const responseData = maybe.response?.data
      if (typeof responseData === 'string') return responseData
      if (responseData && typeof responseData === 'object' && 'message' in responseData) {
        const message = (responseData as { message?: unknown }).message
        if (typeof message === 'string') return message
      }
      if (typeof maybe.message === 'string') return maybe.message
    }
    return fallback
  }

  const handleError = (err: unknown, fallback: string) => {
    const message = getErrorMessage(err, fallback)
    setActionError(message)
    onToast?.(typeof message === 'string' ? message : fallback)
  }

  const parseNumber = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return undefined
    const parsed = Number(trimmed)
    return Number.isNaN(parsed) ? undefined : parsed
  }

  const readFilesAsDataUrls = async (files: FileList | null) => {
    if (!files || files.length === 0) return []
    const fileArray = Array.from(files)
    const results = await Promise.all(
      fileArray.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
            reader.onerror = () => reject(reader.error ?? new Error('Failed to read image file'))
            reader.readAsDataURL(file)
          })
      )
    )
    return results.filter(Boolean)
  }

  const buildFullCardPayload = (form: FullCardForm): ProductFullCard | undefined => {
    const payload: ProductFullCard = {}
    if (form.eyebrow.trim()) payload.eyebrow = form.eyebrow.trim()
    if (form.headline.trim()) payload.headline = form.headline.trim()
    if (form.body.trim()) payload.body = form.body.trim()
    if (form.videoUrl.trim()) payload.videoUrl = form.videoUrl.trim()
    if (form.topNotes.trim()) payload.topNotes = form.topNotes.trim()
    if (form.heartNotes.trim()) payload.heartNotes = form.heartNotes.trim()
    if (form.baseNotes.trim()) payload.baseNotes = form.baseNotes.trim()
    if (form.houseInsight.trim()) payload.houseInsight = form.houseInsight.trim()
    if (form.wearingRitual.trim()) payload.wearingRitual = form.wearingRitual.trim()
    if (form.collectionMessage.trim()) payload.collectionMessage = form.collectionMessage.trim()
    return Object.keys(payload).length > 0 ? payload : undefined
  }

  const queryLoading = isOverview
    ? productsQuery.isLoading || ordersQuery.isLoading || profileQuery.isLoading || reportQuery.isLoading
    : isProductsTab
      ? productsQuery.isLoading
      : isOrdersTab
        ? ordersQuery.isLoading
        : isProfileTab
          ? profileQuery.isLoading
          : isReportsTab
            ? reportQuery.isLoading
            : false

  const queryError = isOverview
    ? getErrorMessage(productsQuery.error, '') ||
      getErrorMessage(ordersQuery.error, '') ||
      getErrorMessage(profileQuery.error, '') ||
      getErrorMessage(reportQuery.error, '')
    : isProductsTab
      ? getErrorMessage(productsQuery.error, 'Failed to load products.')
      : isOrdersTab
        ? getErrorMessage(ordersQuery.error, 'Failed to load orders.')
        : isProfileTab
          ? getErrorMessage(profileQuery.error, 'Failed to load profile.')
          : isReportsTab
            ? getErrorMessage(reportQuery.error, 'Failed to load reports.')
            : null

  const loading = actionLoading || queryLoading
  const error = queryError || actionError

  useEffect(() => {
    setActionError(null)
  }, [activeTab])

  useEffect(() => {
    if (queryError) {
      onToast?.(queryError)
    }
  }, [queryError, onToast])

  const runAction = async (
    action: () => Promise<void>,
    successMessage: string,
    errorMessage: string,
    invalidate?: () => void
  ) => {
    setActionLoading(true)
    setActionError(null)
    try {
      await action()
      onToast?.(successMessage)
      invalidate?.()
    } catch (err) {
      handleError(err, errorMessage)
    } finally {
      setActionLoading(false)
    }
  }

  const handleCreateProduct = () =>
    runAction(
      () =>
        api.post('/api/seller/products', {
          title: productForm.title,
          description: productForm.description || undefined,
          mrpPrice: parseNumber(productForm.mrpPrice),
          sellingPrice: parseNumber(productForm.sellingPrice),
          quantity: parseNumber(productForm.quantity),
          size: productForm.size || undefined,
          images: productImages.length ? productImages : undefined,
          categoryId: parseNumber(productForm.categoryId),
          categoryName: productForm.categoryName || undefined,
          category2: productForm.category2 || undefined,
          category3: productForm.category3 || undefined,
          fullCard: buildFullCardPayload(productForm.fullCard),
          fullCardImages: productForm.fullCardImages ? productForm.fullCardImages.split(',').map(s => s.trim()).filter(Boolean) : undefined
        }),
      'Product created.',
      'Failed to create product.',
      () => {
        setProductForm({
          title: '',
          description: '',
          mrpPrice: '',
          sellingPrice: '',
          discount: '',
          quantity: '',
          size: '',
          categoryId: '',
          categoryName: '',
          category2: '',
          category3: '',
          fullCardImages: '',
          fullCard: createEmptyFullCardForm()
        })
        setProductImages([])
        queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
        onProductsChanged?.()
      }
    )

  const handleUpdateProduct = () => {
    if (!productUpdate.id) return
    runAction(
      () =>
        api.put(`/api/seller/products/${productUpdate.id}`, {
          title: productUpdate.title || undefined,
          description: productUpdate.description || undefined,
          mrpPrice: parseNumber(productUpdate.mrpPrice),
          sellingPrice: parseNumber(productUpdate.sellingPrice),
          quantity: parseNumber(productUpdate.quantity),
          size: productUpdate.size || undefined,
          discount: parseNumber(productUpdate.discount),
          images: productUpdateImages.length ? productUpdateImages.map(url => ({ imageUrl: url })) : undefined,
          fullCard: buildFullCardPayload(productUpdate.fullCard),
          fullCardImages: productUpdate.fullCardImages ? productUpdate.fullCardImages.split(',').map(s => s.trim()).filter(Boolean) : undefined
        }),
      'Product updated.',
      'Failed to update product.',
      () => {
        setProductUpdate({
          id: '',
          title: '',
          description: '',
          mrpPrice: '',
          sellingPrice: '',
          discount: '',
          quantity: '',
          size: '',
          categoryId: '',
          categoryName: '',
          category2: '',
          category3: '',
          fullCardImages: '',
          fullCard: createEmptyFullCardForm()
        })
        setProductUpdateImages([])
        queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
      }
    )
  }

  const handleDeleteProduct = (productId: number) =>
    runAction(
      () => api.delete(`/api/seller/products/${productId}`),
      'Product deleted.',
      'Failed to delete product.',
      () => {
        queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
        onProductsChanged?.()
      }
    )

  const handleOrderStatusUpdate = (orderId: number, status: string) =>
    runAction(
      () => api.patch(`/api/seller/orders/${orderId}/status`, null, { params: { status } }),
      'Order status updated.',
      'Failed to update order status.',
      () => queryClient.invalidateQueries({ queryKey: ['seller', 'orders'] })
    )

  const handleUpdateProfile = () =>
    runAction(
      () =>
        api.patch('/api/seller/update', {
          sellerName: profileForm.sellerName || undefined,
          phoneNumber: profileForm.mobile || undefined,
          GSTIN: profileForm.gstin || undefined,
          businessName: profileForm.businessName || undefined,
          businessEmail: profileForm.businessEmail || undefined,
          businessMobile: profileForm.businessMobile || undefined,
          businessAddress: profileForm.businessAddress || undefined,
          logo: profileForm.logoUrl || undefined,
          banner: profileForm.bannerUrl || undefined,
          accountNumber: profileForm.bankAccountNumber || undefined,
          accountHolderName: profileForm.bankHolderName || undefined,
          ifsCode: profileForm.bankIfscCode || undefined,
          pickupAddress: {
            address: profileForm.pickupAddress || undefined,
            city: profileForm.pickupCity || undefined,
            state: profileForm.pickupState || undefined,
            pinCode: profileForm.pickupPincode || undefined,
            phoneNumber: profileForm.pickupMobile || undefined
          }
        }),
      'Profile updated.',
      'Failed to update profile.',
      () => queryClient.invalidateQueries({ queryKey: ['seller', 'profile'] })
    )

  const handleRefresh = () => {
    if (isOverview || isProductsTab) {
      queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
    }
    if (isOverview || isOrdersTab) {
      queryClient.invalidateQueries({ queryKey: ['seller', 'orders'] })
    }
    if (isOverview || isProfileTab) {
      queryClient.invalidateQueries({ queryKey: ['seller', 'profile'] })
    }
    if (isOverview || isReportsTab) {
      queryClient.invalidateQueries({ queryKey: ['seller', 'report'] })
    }
  }

  if (loading && metricEntries.length === 0 && products.length === 0) {
    return <div className="panel">Syncing with seller studio...</div>
  }

  const FullCardFormSection = ({ form, setForm, isUpdate = false }: { 
    form: FullCardForm, 
    setForm: React.Dispatch<React.SetStateAction<any>>,
    isUpdate?: boolean 
  }) => (
    <div className="admin-form-section" style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #eee' }}>
      <p className="eyebrow" style={{ marginBottom: '1rem' }}>Full Card Compositions</p>
      <label>
        Eyebrow
        <input
          placeholder="e.g. A Modern Twist To The Aoud Collection"
          value={form.eyebrow}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, eyebrow: e.target.value }
          }))}
        />
      </label>
      <label>
        Headline
        <input
          placeholder="e.g. Espresso Aoud"
          value={form.headline}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, headline: e.target.value }
          }))}
        />
      </label>
      <label>
        Main Story / Body
        <textarea
          style={{ minHeight: '120px' }}
          placeholder="Rich, warm, and addictive, this gourmand composition..."
          value={form.body}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, body: e.target.value }
          }))}
        />
      </label>
      <div className="admin-form-row">
        <label>
          Top Notes
          <input
            value={form.topNotes}
            onChange={(e) => setForm((prev: any) => ({
              ...prev,
              fullCard: { ...prev.fullCard, topNotes: e.target.value }
            }))}
          />
        </label>
        <label>
          Heart Notes
          <input
            value={form.heartNotes}
            onChange={(e) => setForm((prev: any) => ({
              ...prev,
              fullCard: { ...prev.fullCard, heartNotes: e.target.value }
            }))}
          />
        </label>
      </div>
      <label>
        Base Notes
        <input
          value={form.baseNotes}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, baseNotes: e.target.value }
          }))}
        />
      </label>
      <label>
        Perfumer's / House Insight
        <textarea
          style={{ minHeight: '100px' }}
          value={form.houseInsight}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, houseInsight: e.target.value }
          }))}
        />
      </label>
      <label>
        Wearing Ritual
        <input
          value={form.wearingRitual}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, wearingRitual: e.target.value }
          }))}
        />
      </label>
      <label>
        Collection Message
        <input
          value={form.collectionMessage}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, collectionMessage: e.target.value }
          }))}
        />
      </label>
      <label>
        Video URL
        <input
          placeholder="MP4 or YouTube link"
          value={form.videoUrl}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCard: { ...prev.fullCard, videoUrl: e.target.value }
          }))}
        />
      </label>
      <label>
        Full Card Images (comma separated URLs)
        <textarea
          placeholder="url1, url2, url3..."
          value={isUpdate ? productUpdate.fullCardImages : productForm.fullCardImages}
          onChange={(e) => setForm((prev: any) => ({
            ...prev,
            fullCardImages: e.target.value
          }))}
        />
      </label>
    </div>
  )

  return (
    <section className="admin-view seller-view">
      <div className="admin-hero seller-hero">
        <div>
          <p className="eyebrow">Seller</p>
          <h2>{sellerName} dashboard</h2>
          <p className="lede">Manage your artisan compositions and fulfill client orders.</p>
        </div>
        <button className="ghost" onClick={handleRefresh}>
          Refresh
        </button>
      </div>

      <div className="admin-tabs">
        {SELLER_TABS.map((tab) => (
          <button
            key={tab.id}
            className={`pill ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabSelect(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && <div className="panel admin-error">{error}</div>}

      {activeTab === 'overview' && (
        <div className="admin-overview seller-overview">
          <div className="overview-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' }}>
              <div>
                <p className="eyebrow">Seller studio</p>
                <h2>{sellerName} overview</h2>
                <p className="lede">Track sales momentum, orders, and catalog performance.</p>
              </div>
              <div className="quick-chart" style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', height: '50px', padding: '0 1rem' }}>
                {primaryStats.map(s => {
                  const percent = percentOfMax(s.numericValue);
                  return (
                    <div key={s.key} title={`${s.label}: ${s.value}`} style={{ 
                      width: '16px', 
                      height: `${Math.max(15, percent)}%`, 
                      backgroundColor: s.accent,
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 1s ease-out'
                    }} />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="overview-grid">
            <div className="overview-kpis">
              {primaryStats.length === 0 && (
                <div className="overview-kpi">
                  <div className="overview-kpi-top">
                    <span className="overview-kpi-label">No metrics yet</span>
                  </div>
                  <div className="overview-kpi-value">--</div>
                  <div className="overview-kpi-bar">
                    <span style={{ width: '15%' }} />
                  </div>
                </div>
              )}
              {primaryStats.map((stat) => (
                <div
                  key={stat.key}
                  className="overview-kpi"
                  style={{ '--accent': stat.accent } as CSSProperties}
                >
                  <div className="overview-kpi-top">
                    <span className="overview-kpi-label">{stat.label}</span>
                    <span className="overview-kpi-percent">+12%</span>
                  </div>
                  <div className="overview-kpi-value">{formatValue(stat.value)}</div>
                  
                  <div className="overview-trend" style={{ height: '30px', marginTop: '1rem', opacity: 0.6 }}>
                    <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path 
                        d="M0,20 Q25,25 50,10 T100,15" 
                        fill="none" 
                        stroke={stat.accent} 
                        strokeWidth="2" 
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="overview-kpi-bar">
                    <span style={{ width: `${percentOfMax(stat.numericValue)}%`, backgroundColor: stat.accent }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="overview-card overview-actions">
              <div className="overview-card-header">
                <div>
                  <p className="eyebrow">Shortcuts</p>
                  <h3>Management</h3>
                </div>
              </div>
              <div className="overview-action-grid">
                <button className="solid" onClick={() => handleTabSelect('products')}>
                  Manage products
                </button>
                <button className="ghost" onClick={() => handleTabSelect('orders')}>
                  Active orders
                </button>
                <button className="ghost" onClick={() => handleTabSelect('profile')}>
                  Update profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="admin-split">
          <div className="admin-table-container">
            <div className="admin-table">
              <div className="admin-row admin-row-head">
                <span>ID</span>
                <span>Title</span>
                <span>Category</span>
                <span>Price</span>
                <span>Stock</span>
                <span>Actions</span>
              </div>
              {products.map((product) => {
                const isSelected = productUpdate.id === String(product.id)
                return (
                  <div className={`admin-row ${isSelected ? 'is-selected' : ''}`} key={product.id}>
                    <span data-label="ID">{product.id}</span>
                    <span data-label="Title">{product.title}</span>
                    <span data-label="Category">{product.categoryName || 'N/A'}</span>
                    <span data-label="Price">${product.sellingPrice}</span>
                    <span data-label="Stock">{product.quantity ?? 0}</span>
                    <span className="admin-actions" data-label="Actions">
                      <button
                        className="ghost"
                        onClick={() =>
                          setProductUpdate({
                            id: String(product.id),
                            title: product.title || '',
                            description: product.description || '',
                            mrpPrice: String(product.mrpPrice || ''),
                            sellingPrice: String(product.sellingPrice || ''),
                            discount: String(product.discount || ''),
                            quantity: String(product.quantity || ''),
                            size: product.size || '',
                            categoryId: String(product.categoryId || ''),
                            categoryName: product.categoryName || '',
                            category2: product.category2 || '',
                            category3: product.category3 || '',
                            fullCardImages: product.fullCardImages?.join(', ') || '',
                            fullCard: product.fullCard
                              ? {
                                  eyebrow: product.fullCard.eyebrow || '',
                                  headline: product.fullCard.headline || '',
                                  body: product.fullCard.body || '',
                                  videoUrl: product.fullCard.videoUrl || '',
                                  topNotes: product.fullCard.topNotes || '',
                                  heartNotes: product.fullCard.heartNotes || '',
                                  baseNotes: product.fullCard.baseNotes || '',
                                  houseInsight: product.fullCard.houseInsight || '',
                                  wearingRitual: product.fullCard.wearingRitual || '',
                                  collectionMessage: product.fullCard.collectionMessage || ''
                                }
                              : createEmptyFullCardForm()
                          })
                        }
                      >
                        Edit
                      </button>
                      <button className="ghost danger" onClick={() => handleDeleteProduct(product.id)}>
                        Delete
                      </button>
                    </span>
                  </div>
                )
              })}
              <Pagination totalPages={(productsQuery.data as PaginatedContent<ProductDTO>)?._pagination?.totalPages ?? 1} />
            </div>
          </div>
          <div className="admin-form seller-products-form">
            <h3>Add product</h3>
            <label>
              Title
              <input
                required
                value={productForm.title}
                onChange={(e) => setProductForm((prev) => ({ ...prev, title: e.target.value }))}
              />
            </label>
            <label>
              Description
              <textarea
                value={productForm.description}
                onChange={(e) => setProductForm((prev) => ({ ...prev, description: e.target.value }))}
              />
            </label>
            <div className="admin-form-row">
              <label>
                MRP price
                <input
                  type="number"
                  value={productForm.mrpPrice}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, mrpPrice: e.target.value }))}
                />
              </label>
              <label>
                Selling price
                <input
                  type="number"
                  value={productForm.sellingPrice}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, sellingPrice: e.target.value }))}
                />
              </label>
            </div>
            <div className="admin-form-row">
              <label>
                Quantity
                <input
                  type="number"
                  value={productForm.quantity}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, quantity: e.target.value }))}
                />
              </label>
              <label>
                Category ID
                <input
                  type="number"
                  value={productForm.categoryId}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, categoryId: e.target.value }))}
                />
              </label>
            </div>
            <div className="admin-form-row">
              <label>
                Category Name
                <input
                  value={productForm.categoryName}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, categoryName: e.target.value }))}
                />
              </label>
              <label>
                Size
                <input
                  value={productForm.size}
                  onChange={(e) => setProductForm((prev) => ({ ...prev, size: e.target.value }))}
                />
              </label>
            </div>

            <div className="admin-form-section">
              <h4>Images</h4>
              <div className="admin-form-row">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={async (e) => {
                    const images = await readFilesAsDataUrls(e.target.files)
                    setProductImages((prev) => [...prev, ...images])
                  }}
                />
              </div>
              <div className="admin-image-preview-grid">
                {productImages.map((src, idx) => (
                  <div key={idx} className="admin-image-preview">
                    <img src={src} alt="Preview" />
                    <button type="button" onClick={() => setProductImages((prev) => prev.filter((_, i) => i !== idx))}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <FullCardFormSection form={productForm.fullCard} setForm={setProductForm} />

            <button className="solid" onClick={handleCreateProduct} disabled={actionLoading} style={{ marginTop: '2rem' }}>
              Create product
            </button>

            {productUpdate.id && (
              <div className="admin-form-update" style={{ marginTop: '4rem', paddingTop: '4rem', borderTop: '2px solid #333' }}>
                <h3>Update product (ID: {productUpdate.id})</h3>
                <label>
                  Title
                  <input
                    value={productUpdate.title}
                    onChange={(e) => setProductUpdate((prev) => ({ ...prev, title: e.target.value }))}
                  />
                </label>
                <div className="admin-form-row">
                  <label>
                    MRP
                    <input
                      type="number"
                      value={productUpdate.mrpPrice}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, mrpPrice: e.target.value }))}
                    />
                  </label>
                  <label>
                    Price
                    <input
                      type="number"
                      value={productUpdate.sellingPrice}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, sellingPrice: e.target.value }))}
                    />
                  </label>
                </div>
                <div className="admin-form-row">
                  <label>
                    Quantity
                    <input
                      type="number"
                      value={productUpdate.quantity}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, quantity: e.target.value }))}
                    />
                  </label>
                  <label>
                    Category ID
                    <input
                      type="number"
                      value={productUpdate.categoryId}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, categoryId: e.target.value }))}
                    />
                  </label>
                </div>

                <div className="admin-form-row">
                  <label>
                    Discount %
                    <input
                      type="number"
                      value={productUpdate.discount}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, discount: e.target.value }))}
                    />
                  </label>
                  <label>
                    Size
                    <input
                      value={productUpdate.size}
                      onChange={(e) => setProductUpdate((prev) => ({ ...prev, size: e.target.value }))}
                    />
                  </label>
                </div>

                <div className="admin-form-section">
                  <h4>Update images</h4>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={async (e) => {
                      const images = await readFilesAsDataUrls(e.target.files)
                      setProductUpdateImages((prev) => [...prev, ...images])
                    }}
                  />
                  <div className="admin-image-preview-grid">
                    {productUpdateImages.map((src, idx) => (
                      <div key={idx} className="admin-image-preview">
                        <img src={src} alt="Preview" />
                        <button
                          type="button"
                          onClick={() => setProductUpdateImages((prev) => prev.filter((_, i) => i !== idx))}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <FullCardFormSection form={productUpdate.fullCard} setForm={setProductUpdate} isUpdate />

                <div className="cart-actions" style={{ marginTop: '2rem' }}>
                  <button className="solid" onClick={handleUpdateProduct} disabled={actionLoading}>
                    Update product
                  </button>
                  <button
                    className="ghost"
                    onClick={() => {
                      setProductUpdate({
                        id: '',
                        title: '',
                        description: '',
                        mrpPrice: '',
                        sellingPrice: '',
                        discount: '',
                        quantity: '',
                        size: '',
                        categoryId: '',
                        categoryName: '',
                        category2: '',
                        category3: '',
                        fullCardImages: '',
                        fullCard: createEmptyFullCardForm()
                      })
                      setProductUpdateImages([])
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="admin-orders-container seller-orders">
          <div className="admin-table">
            <div className="admin-row admin-row-head">
              <span>ID</span>
              <span>Order</span>
              <span>Date</span>
              <span>Status</span>
              <span>Total</span>
              <span>Actions</span>
            </div>
            {normalizeArray<Order>(ordersQuery.data).map((order) => (
              <div className="admin-row" key={order.id}>
                <span data-label="ID">{order.id}</span>
                <span data-label="Order">{order.orderId}</span>
                <span data-label="Date">{order.orderDate?.split('T')[0] || 'N/A'}</span>
                <span data-label="Status"><StatusBadge status={order.orderStatus || 'PENDING'} /></span>
                <span data-label="Total">${order.totalSellingPrice}</span>
                <span className="admin-actions" data-label="Actions">
                  <select
                    defaultValue={order.orderStatus}
                    onChange={(e) => handleOrderStatusUpdate(order.id, e.target.value)}
                  >
                    {ORDER_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </span>
              </div>
            ))}
            <Pagination totalPages={(ordersQuery.data as PaginatedContent<Order>)?._pagination?.totalPages ?? 1} />
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="admin-form seller-profile-form">
          <h3>Seller profile</h3>
          <label>
            Seller name
            <input
              value={profileForm.sellerName}
              onChange={(e) => setProfileForm((prev) => ({ ...prev, sellerName: e.target.value }))}
            />
          </label>
          <label>
            Email (read-only)
            <input value={profileForm.email} disabled />
          </label>
          <div className="admin-form-row">
            <label>
              Mobile
              <input
                value={profileForm.mobile}
                onChange={(e) => setProfileForm((prev) => ({ ...prev, mobile: e.target.value }))}
              />
            </label>
            <label>
              GSTIN
              <input
                value={profileForm.gstin}
                onChange={(e) => setProfileForm((prev) => ({ ...prev, gstin: e.target.value }))}
              />
            </label>
          </div>

          <div className="admin-form-section">
            <h4>Business details</h4>
            <label>
              Business name
              <input
                value={profileForm.businessName}
                onChange={(e) => setProfileForm((prev) => ({ ...prev, businessName: e.target.value }))}
              />
            </label>
            <div className="admin-form-row">
              <label>
                Logo URL
                <input
                  value={profileForm.logoUrl}
                  onChange={(e) => setProfileForm((prev) => ({ ...prev, logoUrl: e.target.value }))}
                />
              </label>
              <label>
                Banner URL
                <input
                  value={profileForm.bannerUrl}
                  onChange={(e) => setProfileForm((prev) => ({ ...prev, bannerUrl: e.target.value }))}
                />
              </label>
            </div>
          </div>

          <button className="solid" onClick={handleUpdateProfile} disabled={actionLoading}>
            Save profile changes
          </button>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="admin-overview">
          <div className="overview-header">
            <div>
              <p className="eyebrow">Reports</p>
              <h2>Catalog performance</h2>
            </div>
          </div>
          <div className="overview-grid">
            <div className="overview-kpis">
              {metricEntries.map((stat, idx) => (
                <div
                  key={stat.key}
                  className="overview-kpi"
                  style={{ '--accent': ACCENT_PALETTE[idx % ACCENT_PALETTE.length] } as CSSProperties}
                >
                  <div className="overview-kpi-top">
                    <span className="overview-kpi-label">{stat.label}</span>
                  </div>
                  <div className="overview-kpi-value">{stat.value}</div>
                  <div className="overview-kpi-bar">
                    <span style={{ width: '40%', backgroundColor: ACCENT_PALETTE[idx % ACCENT_PALETTE.length] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default SellerDashboard
