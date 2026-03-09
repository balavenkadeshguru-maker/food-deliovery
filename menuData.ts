import { MenuItem } from '../types/menu';
import { supabaseApiUrl, supabaseHeaders } from '../lib/supabase';

// Map database fields to MenuItem interface
const mapDbToMenuItem = (dbItem: any): MenuItem => ({
  id: dbItem.id,
  name: dbItem.name,
  description: dbItem.description || '',
  price: parseFloat(dbItem.price),
  image: dbItem.image,
  category: dbItem.category,
  hotel: 'Hotel VRM', // Default hotel since not stored in database
  rating: parseFloat(dbItem.rating),
  preparationTime: parseInt(dbItem.preparationtime || dbItem.preparationTime || '15'),
  isVeg: true, // Default value since not stored in database
  isSpicy: false // Default value since not stored in database
});

// Map MenuItem to database fields
const mapMenuItemToDb = (item: MenuItem) => ({
  id: item.id,
  name: item.name,
  description: item.description,
  price: item.price,
  image: item.image,
  category: item.category,
  rating: item.rating,
  preparationTime: item.preparationTime.toString(),
  preparationtime: item.preparationTime,
  isavailable: true,
});

export const getMenuItems = async (): Promise<MenuItem[]> => {
  try {
    const response = await fetch(`${supabaseApiUrl}/food_items?select=*`, {
      method: 'GET',
      headers: supabaseHeaders
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.map(mapDbToMenuItem);
  } catch (error) {
    console.error('Error fetching menu items from Supabase:', error);
    // Return default items if Supabase fails
    return getDefaultMenuItems();
  }
};

export const addMenuItem = async (item: MenuItem): Promise<{ success: boolean; message: string }> => {
  try {
    const dbItem = mapMenuItemToDb(item);
    
    const response = await fetch(`${supabaseApiUrl}/food_items`, {
      method: 'POST',
      headers: supabaseHeaders,
      body: JSON.stringify(dbItem)
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const contentType = response.headers.get('content-type');
        const contentLength = response.headers.get('content-length');
        if (contentType?.includes('application/json') && contentLength !== '0') {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        }
      } catch (parseError) {
        console.warn('Failed to parse error response as JSON:', parseError);
      }
      throw new Error(errorMessage);
    }

    let result = null;
    try {
      const contentType = response.headers.get('content-type');
      const contentLength = response.headers.get('content-length');
      if (contentType?.includes('application/json') && contentLength !== '0') {
        result = await response.json();
      }
    } catch (parseError) {
      console.warn('Response body is not valid JSON, but operation may have succeeded:', parseError);
    }
    
    console.log('✅ Successfully added item to Supabase:', result || 'No response body');
    
    return {
      success: true,
      message: `Successfully added "${item.name}" to the menu!`
    };
  } catch (error) {
    console.error('❌ Error adding item to Supabase:', error);
    return {
      success: false,
      message: `Failed to add item: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};

export const updateMenuItem = async (item: MenuItem): Promise<{ success: boolean; message: string }> => {
  try {
    const dbItem = mapMenuItemToDb(item);
    
    const response = await fetch(`${supabaseApiUrl}/food_items?id=eq.${item.id}`, {
      method: 'PATCH',
      headers: supabaseHeaders,
      body: JSON.stringify(dbItem)
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const contentType = response.headers.get('content-type');
        const contentLength = response.headers.get('content-length');
        if (contentType?.includes('application/json') && contentLength !== '0') {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        }
      } catch (parseError) {
        console.warn('Failed to parse error response as JSON:', parseError);
      }
      throw new Error(errorMessage);
    }

    console.log('✅ Successfully updated item in Supabase');
    
    return {
      success: true,
      message: `Successfully updated "${item.name}"!`
    };
  } catch (error) {
    console.error('❌ Error updating item in Supabase:', error);
    return {
      success: false,
      message: `Failed to update item: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};

export const deleteMenuItem = async (itemId: string): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${supabaseApiUrl}/food_items?id=eq.${itemId}`, {
      method: 'DELETE',
      headers: supabaseHeaders
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const contentType = response.headers.get('content-type');
        const contentLength = response.headers.get('content-length');
        if (contentType?.includes('application/json') && contentLength !== '0') {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        }
      } catch (parseError) {
        console.warn('Failed to parse error response as JSON:', parseError);
      }
      throw new Error(errorMessage);
    }

    console.log('✅ Successfully deleted item from Supabase');
    
    return {
      success: true,
      message: 'Successfully deleted item from menu!'
    };
  } catch (error) {
    console.error('❌ Error deleting item from Supabase:', error);
    return {
      success: false,
      message: `Failed to delete item: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};

// Default menu items for fallback
const getDefaultMenuItems = (): MenuItem[] => [
  {
    id: '1',
    name: 'Butter Chicken',
    description: 'Tender chicken pieces in a rich, creamy tomato-based sauce with aromatic spices',
    price: 280,
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Course',
    hotel: 'Hotel VRM',
    rating: 4.5,
    preparationTime: 25,
    isVeg: false,
    isSpicy: true
  },
  {
    id: '2',
    name: 'Paneer Tikka Masala',
    description: 'Grilled cottage cheese cubes in a creamy, mildly spiced tomato gravy',
    price: 250,
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Course',
    hotel: 'Hotel VRM',
    rating: 4.3,
    preparationTime: 20,
    isVeg: true,
    isSpicy: false
  }
];

// For backward compatibility
export const menuItems = [];