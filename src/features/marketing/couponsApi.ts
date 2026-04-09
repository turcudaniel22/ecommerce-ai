import { api } from '../../services/api';

export const applyCoupon = async (couponCode: string, orderAmount: number) => {
  const response = await api.post('/api/coupons/apply', {
    couponCode,
    orderAmount
  });
  return response.data; // Returns the new total amount (Double)
};
