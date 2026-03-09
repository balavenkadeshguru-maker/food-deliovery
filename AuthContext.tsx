import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabaseApiUrl, supabaseHeaders } from '../lib/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  photo?: string;
  registrationDate: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone?: string, address?: string) => Promise<boolean>;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedIsAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsAdmin(savedIsAdmin);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      if (!email || !password) {
        return false;
      }

      // Get user from Supabase
      try {
        const response = await fetch(`${supabaseApiUrl}/users?email=eq.${email}&select=*`, {
          method: 'GET',
          headers: supabaseHeaders
        });
        
        if (!response.ok) {
          console.error('Failed to fetch user from Supabase:', response.status);
          return false;
        }
        
        let users = [];
        try {
          const contentType = response.headers.get('content-type');
          const contentLength = response.headers.get('content-length');
          
          if (contentType && contentType.includes('application/json') && contentLength !== '0') {
            users = await response.json();
          }
        } catch (jsonError) {
          console.warn('Failed to parse JSON response during login:', jsonError);
          return false;
        }
        
        if (users.length === 0) {
          return false; // User not found
        }
        
        const dbUser = users[0];
        
        // Map database user to UI user format
        const userData: User = {
          id: dbUser.id,
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone || '',
          address: dbUser.address || '', // Safe access with fallback
          photo: dbUser.photo || '', // Safe access with fallback
          registrationDate: dbUser.created_at || new Date().toISOString()
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      } catch (error) {
        console.error('Error fetching user from Supabase:', error);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string, address?: string): Promise<boolean> => {
    try {
      if (!name || !email || !password) {
        return false;
      }

      // Check if user already exists in Supabase
      try {
        const checkResponse = await fetch(`${supabaseApiUrl}/users?email=eq.${email}&select=id`, {
          method: 'GET',
          headers: supabaseHeaders
        });
        
        if (checkResponse.ok) {
          const existingUsers = await checkResponse.json();
          if (existingUsers.length > 0) {
            return false; // User already exists
          }
        }
      } catch (error) {
        console.error('Error checking existing user:', error);
      }
      
      // Create user data
      const userDataForDB = {
        name,
        email
      };
      
      // Insert user into Supabase
      const response = await fetch(`${supabaseApiUrl}/users`, {
        method: 'POST',
        headers: supabaseHeaders,
        body: JSON.stringify(userDataForDB)
      });

      if (!response.ok) {
        console.error('Failed to create user in Supabase:', response.status);
        return false;
      }

      // Handle Supabase response with robust JSON parsing
      let dbUser = null;
      try {
        const contentType = response.headers.get('content-type');
        const contentLength = response.headers.get('content-length');
        
        if (contentType && contentType.includes('application/json') && contentLength !== '0') {
          const createdUser = await response.json();
          dbUser = Array.isArray(createdUser) ? createdUser[0] : createdUser;
        }
      } catch (jsonError) {
        console.warn('Failed to parse JSON response, using fallback values:', jsonError);
      }
      
      // Set user data with additional fields for UI
      const fullUserData = {
        id: dbUser?.id?.toString() || crypto.randomUUID(), // Use DB ID or fallback to UUID
        name,
        email,
        address: address || '',
        phone: phone || '',
        photo: '',
        registrationDate: dbUser?.created_at || new Date().toISOString()
      };
      
      setUser(fullUserData);
      localStorage.setItem('user', JSON.stringify(fullUserData));
      
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    // Mock admin authentication
    if (email === 'admin@hgbites.com' && password === 'admin123') {
      const adminData = {
        id: 'admin',
        name: 'Admin',
        email: 'admin@hgbites.com',
        phone: '',
        address: '',
        photo: '',
        registrationDate: new Date().toISOString()
      };
      setUser(adminData);
      setIsAdmin(true);
      localStorage.setItem('user', JSON.stringify(adminData));
      localStorage.setItem('isAdmin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in Supabase (for fields that exist in the database)
      try {
        const dbUpdateData: any = {};
        if (userData.name) dbUpdateData.name = userData.name;
        if (userData.email) dbUpdateData.email = userData.email;
        
        if (Object.keys(dbUpdateData).length > 0) {
          fetch(`${supabaseApiUrl}/users?id=eq.${user.id}`, {
            method: 'PATCH',
            headers: supabaseHeaders,
            body: JSON.stringify(dbUpdateData)
          }).catch(error => {
            console.error('Error updating user in Supabase:', error);
          });
        }
      } catch (error) {
        console.error('Error updating user profile:', error);
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAdmin,
      loading,
      login,
      register,
      adminLogin,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}