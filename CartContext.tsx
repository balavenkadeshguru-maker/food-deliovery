import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem } from '../types/menu';
import { useAuth } from './AuthContext';
import { supabaseApiUrl } from '../lib/supabase';

interface CartItem extends MenuItem {
  quantity: number;
}

interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  orderDate: Date;
  estimatedDeliveryTime: number;
}
interface CartContextType {
  cartItems: CartItem[];
  wishlistItems: MenuItem[];
  orders: Order[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (item: MenuItem) => void;
  removeFromWishlist: (id: string) => void;
  placeOrder: (deliveryAddress: string) => Promise<string>;
  getUserOrders: () => Order[];
  getAllOrders: () => Order[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  removeOrder: (orderId: string) => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Supabase headers for wishlist operations
  const supabaseWishlistHeaders = {
    'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3cnd4bXhmZ2hyc2tkaW9seWR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwNDY4MzksImV4cCI6MjA3NDYyMjgzOX0.o3nyNFTvWEehDD2mlPFeM2vQeHsv8PhPrcEKQcBbzB8',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3cnd4bXhmZ2hyc2tkaW9seWR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwNDY4MzksImV4cCI6MjA3NDYyMjgzOX0.o3nyNFTvWEehDD2mlPFeM2vQeHsv8PhPrcEKQcBbzB8',
    'Content-Type': 'application/json'
  };

  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.id}`);
      const savedWishlist = localStorage.getItem(`wishlist_${user.id}`);
      
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
      
      // Load wishlist from Supabase instead of localStorage
      loadWishlistFromSupabase();
    }
    
    // Load all orders
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders).map((order: any) => ({
        ...order,
        orderDate: new Date(order.orderDate)
      }));
      setOrders(parsedOrders);
    }
    
    // Clean up old orders (24 hours)
    cleanupOldOrders();
  }, [user]);

  // Load wishlist from Supabase
  const loadWishlistFromSupabase = async () => {
    if (!user) return;
    
    try {
      const response = await fetch(`${supabaseApiUrl}/wislist?user_id=eq.${user.id}&select=*`, {
        method: 'GET',
        headers: supabaseWishlistHeaders
      });

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        const contentLength = response.headers.get('content-length');
        
        if (contentType?.includes('application/json') && contentLength !== '0') {
          const wishlistData = await response.json();
          
          // Convert Supabase wishlist data to MenuItem format
          const menuItems: MenuItem[] = wishlistData.map((item: any) => ({
            id: item.id.toString(),
            name: item.name,
            description: item.description || '',
            price: parseFloat(item.price),
            image: item.image || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
            category: item.category || 'Main Course',
            hotel: 'Hotel VRM' as 'Hotel VRM',
            rating: parseFloat(item.rating) || 4.0,
            preparationTime: 15,
            isVeg: true,
            isSpicy: false
          }));
          
          setWishlistItems(menuItems);
        }
      }
    } catch (error) {
      console.error('Error loading wishlist from Supabase:', error);
      // Fallback to localStorage if Supabase fails
      const savedWishlist = localStorage.getItem(`wishlist_${user.id}`);
      if (savedWishlist) {
        setWishlistItems(JSON.parse(savedWishlist));
      }
    }
  };
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cartItems));
    }
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const cleanupOldOrders = () => {
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      const filteredOrders = parsedOrders.filter((order: any) => {
        const orderDate = new Date(order.orderDate);
        return orderDate > twentyFourHoursAgo || order.status !== 'delivered';
      });
      
      if (filteredOrders.length !== parsedOrders.length) {
        localStorage.setItem('orders', JSON.stringify(filteredOrders));
        setOrders(filteredOrders.map((order: any) => ({
          ...order,
          orderDate: new Date(order.orderDate)
        })));
      }
    }
  };
  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const addToWishlist = async (item: MenuItem) => {
    if (!user) return;
    
    // Check if item already exists in wishlist
    const exists = wishlistItems.find(wishItem => wishItem.id === item.id);
    if (exists) return;
    
    try {
      // Add to Supabase
      const wishlistData = {
        user_id: user.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
        rating: item.rating
      };
      
      const response = await fetch(`${supabaseApiUrl}/wislist`, {
        method: 'POST',
        headers: supabaseWishlistHeaders,
        body: JSON.stringify(wishlistData)
      });
      
      if (response.ok) {
        console.log('✅ Successfully added item to wishlist in Supabase');
        // Update local state
        setWishlistItems(prev => [...prev, item]);
        // Also update localStorage as backup
        localStorage.setItem(`wishlist_${user.id}`, JSON.stringify([...wishlistItems, item]));
      } else {
        console.error('❌ Failed to add item to wishlist in Supabase:', response.status);
        // Fallback to localStorage only
        setWishlistItems(prev => [...prev, item]);
        localStorage.setItem(`wishlist_${user.id}`, JSON.stringify([...wishlistItems, item]));
      }
    } catch (error) {
      console.error('❌ Error adding item to wishlist:', error);
      // Fallback to localStorage only
      setWishlistItems(prev => [...prev, item]);
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify([...wishlistItems, item]));
    }
  };

  const removeFromWishlist = async (id: string) => {
    if (!user) return;
    
    try {
      // Remove from Supabase
      const response = await fetch(`${supabaseApiUrl}/wislist?user_id=eq.${user.id}&id=eq.${id}`, {
        method: 'DELETE',
        headers: supabaseWishlistHeaders
      });
      
      if (response.ok) {
        console.log('✅ Successfully removed item from wishlist in Supabase');
      } else {
        console.error('❌ Failed to remove item from wishlist in Supabase:', response.status);
      }
    } catch (error) {
      console.error('❌ Error removing item from wishlist:', error);
    }
    
    // Update local state regardless of Supabase success/failure
    const updatedWishlist = wishlistItems.filter(item => item.id !== id);
    setWishlistItems(updatedWishlist);
    localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(updatedWishlist));
  };

  const placeOrder = async (deliveryAddress: string): Promise<string> => {
    if (!user || cartItems.length === 0) {
      throw new Error('Cannot place order');
    }

    const orderId = `ORD${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      userId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone || '',
      deliveryAddress: deliveryAddress || user.address || '',
      items: [...cartItems],
      totalAmount: getTotalPrice() + 50 + Math.round(getTotalPrice() * 0.1), // Including delivery and tax
      status: 'pending',
      orderDate: new Date(),
      estimatedDeliveryTime: 30
       // Default to COD, can be enhanced to accept parameter
    };

    setOrders(prev => [...prev, newOrder]);
    clearCart();
    
    return orderId;
  };

  const getUserOrders = (): Order[] => {
    if (!user) return [];
    return orders.filter(order => order.userId === user.id);
  };

  const getAllOrders = (): Order[] => {
    return orders;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status }
          : order
      )
    );
  };

  const removeOrder = (orderId: string) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      wishlistItems,
      orders,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      placeOrder,
      getUserOrders,
      getAllOrders,
      updateOrderStatus,
      removeOrder,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}