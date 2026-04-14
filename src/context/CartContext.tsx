/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import type { CartResponse } from '../types/backend';

export type CartItem = CartResponse['cartItems'][number];
type CartData = CartResponse;

interface CartContextType {
    cart: CartData | null;
    fetchCart: () => Promise<void>;
    addToCart: (productId: number, size: string, quantity: number) => Promise<void>;
    updateCartItem: (itemId: number, quantity: number) => Promise<void>;
    removeFromCart: (itemId: number) => Promise<void>;
    loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuth();
    const [cart, setCart] = useState<CartData | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) {
            setCart(null);
            return;
        }
        setLoading(true);
        try {
            const response = await api.get('/api/cart/get');
            setCart(response.data);
        } catch (error) {
            console.error('Failed to fetch cart', error);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addToCart = async (productId: number, size: string, quantity: number) => {
        if (!isAuthenticated) return;
        try {
            await api.post('/api/cart/add', { productId, size, quantity });
            await fetchCart();
        } catch (error) {
            console.error('Failed to add to cart', error);
            throw error;
        }
    };

    const updateCartItem = async (itemId: number, quantity: number) => {
        if (!isAuthenticated) return;
        try {
            await api.put(`/api/cart-items/update/${itemId}`, { quantity });
            await fetchCart();
        } catch (error) {
            console.error('Failed to update cart item', error);
            throw error;
        }
    };

    const removeFromCart = async (itemId: number) => {
        if (!isAuthenticated) return;
        try {
            await api.delete(`/api/cart-items/delete/${itemId}`);
            await fetchCart();
        } catch (error) {
            console.error('Failed to remove from cart', error);
            throw error;
        }
    };

    const value = useMemo(() => ({ 
        cart, 
        fetchCart, 
        addToCart, 
        updateCartItem, 
        removeFromCart, 
        loading 
    }), [cart, fetchCart, addToCart, updateCartItem, removeFromCart, loading]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
