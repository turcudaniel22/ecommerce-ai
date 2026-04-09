import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { applyCoupon } from '../features/marketing/couponsApi'
import { useAuth } from '../context/AuthContext'
import { useAppDispatch } from '../store/hooks'
import { setToast } from '../store/uiSlice'
import { getErrorMessage } from '../utils/getErrorMessage'

type CheckoutAddress = {
  fullName: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  phoneNumber: string
}

export function useCheckoutFlow() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { userRole } = useAuth()

  const [checkoutAddress, setCheckoutAddress] = useState<CheckoutAddress>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phoneNumber: ''
  })

  const [couponCode, setCouponCode] = useState('')
  const [appliedDiscount, setAppliedDiscount] = useState<number | null>(null)
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false)

  const handleApplyCoupon = async (subtotal: number) => {
    console.log('Attempting to apply coupon:', couponCode, 'for subtotal:', subtotal);
    if (!couponCode.trim()) {
      dispatch(setToast({ message: 'Please enter a coupon code', type: 'error' }))
      return
    }

    setIsApplyingCoupon(true)
    try {
      const newTotal = await applyCoupon(couponCode, subtotal)
      console.log('Coupon API response (new total):', newTotal);
      const discountAmount = subtotal - newTotal
      setAppliedDiscount(discountAmount)
      dispatch(setToast({ message: `Coupon "${couponCode}" applied! You saved €${discountAmount.toFixed(2)}` }))
    } catch (error: unknown) {
      console.error('Coupon Error:', error);
      dispatch(setToast({ message: getErrorMessage(error, 'Invalid coupon code'), type: 'error' }))
      setAppliedDiscount(null)
    } finally {
      setIsApplyingCoupon(false)
    }
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(setToast({ message: 'Creating order...' }))
    try {
      // 1. Create the order with address details
      const orderResponse = await api.post('/api/orders', {
        locality: checkoutAddress.fullName,
        address: checkoutAddress.address,
        city: checkoutAddress.city,
        state: checkoutAddress.state || 'Standard', // Use state from state or default
        pinCode: checkoutAddress.zip,
        phoneNumber: checkoutAddress.phoneNumber
      }, {
        params: {
          couponCode: appliedDiscount ? couponCode : undefined
        }
      })
      
      const order = orderResponse.data
      const orderId = order.id

      if (!orderId) {
        throw new Error('Failed to retrieve order ID')
      }

      dispatch(setToast({ message: 'Generating payment link...' }))

      // 2. Create payment link for the generated order
      const paymentResponse = await api.post(`/api/paymentorders/create-payment-link/${orderId}`)
      
      const { payment_link_url } = paymentResponse.data
      if (payment_link_url) {
        window.location.href = payment_link_url
      } else {
        dispatch(setToast({ message: 'Failed to generate payment link', type: 'error' }))
      }
    } catch (error: unknown) {
      console.error('Checkout Error:', error);
      dispatch(setToast({ message: getErrorMessage(error, 'Order creation failed. Please try again.'), type: 'error' }))
    }
  }

  return {
    checkoutAddress,
    setCheckoutAddress,
    handlePlaceOrder,
    couponCode,
    setCouponCode,
    appliedDiscount,
    handleApplyCoupon,
    isApplyingCoupon
  }
}
