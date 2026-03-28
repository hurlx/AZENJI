import { createClient } from "@/app/utils/supabase/client";
/**
 * Fetch collections with product counts
 */
export async function fetchCollections({
  page = 1,
  limit = 12,
  search = '',
  sortBy = 'newest',
} = {}) {
  const supabase = createClient();
  
  try {
    // Use the view that includes product counts
    let query = supabase
      .from('collections_with_counts')
      .select('*', { count: 'exact' });

    // Apply search filter
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    // Apply sorting
    switch (sortBy) {
      case 'oldest':
        query = query.order('created_at', { ascending: true });
        break;
      case 'name_asc':
        query = query.order('name', { ascending: true });
        break;
      case 'name_desc':
        query = query.order('name', { ascending: false });
        break;
      case 'items_high':
        query = query.order('product_count', { ascending: false });
        break;
      case 'items_low':
        query = query.order('product_count', { ascending: true });
        break;
      default: // newest
        query = query.order('created_at', { ascending: false });
    }

    // Apply pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      data: data || [],
      count: count || 0,
    };
  } catch (error) {
    console.error('Error fetching collections:', error);
    throw error;
  }
}

/**
 * Fetch products by collection_id
 */
export async function fetchProductsByCollection({
  collectionId,
  page = 1,
  limit = 100,
  activeOnly = true,
} = {}) {
  const supabase = createClient();
  
  try {
    let query = supabase
      .from('products')
      .select('*', { count: 'exact' })
      .eq('collection_id', collectionId);

    // Only show active products by default
    if (activeOnly) {
      query = query.eq('active', true);
    }

    // Sort by newest first
    query = query.order('created_at', { ascending: false });

    // Apply pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      data: data || [],
      count: count || 0,
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

/**
 * Get a single collection by slug
 */
export async function getCollectionBySlug(slug) {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from('collections_with_counts')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;

    return data;
  } catch (error) {
    console.error('Error fetching collection:', error);
    throw error;
  }
}

/**
 * Get a single collection by ID
 */
export async function getCollectionById(id) {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from('collections_with_counts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    return data;
  } catch (error) {
    console.error('Error fetching collection:', error);
    throw error;
  }
}

/**
 * Get a single product by ID
 */
export async function getProductById(id) {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        collection:collections(
          id,
          name,
          slug
        )
      `)
      .eq('id', id)
      .eq('active', true)
      .single();

    if (error) throw error;

    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

/**
 * Get a single product by slug
 */
export async function getProductBySlug(slug) {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        collection:collections(
          id,
          name,
          slug
        )
      `)
      .eq('slug', slug)
      .eq('active', true)
      .single();

    if (error) throw error;

    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

/**
 * Search products across all collections
 */
export async function searchProducts({
  search = '',
  page = 1,
  limit = 20,
  sortBy = 'newest',
  activeOnly = true,
} = {}) {
  const supabase = createClient();
  
  try {
    let query = supabase
      .from('products')
      .select('*', { count: 'exact' });

    // Only active products
    if (activeOnly) {
      query = query.eq('active', true);
    }

    // Apply search
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,category.ilike.%${search}%`);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price_low':
        query = query.order('price', { ascending: true, nullsFirst: false });
        break;
      case 'price_high':
        query = query.order('price', { ascending: false, nullsFirst: false });
        break;
      case 'name_asc':
        query = query.order('name', { ascending: true });
        break;
      case 'name_desc':
        query = query.order('name', { ascending: false });
        break;
      default: // newest
        query = query.order('created_at', { ascending: false });
    }

    // Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      data: data || [],
      count: count || 0,
    };
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Parse images JSON field
 */
export function parseImages(imagesField) {
  if (!imagesField) return [];
  
  try {
    // If it's already an array, return it
    if (Array.isArray(imagesField)) return imagesField;
    
    // If it's a JSON string, parse it
    if (typeof imagesField === 'string') {
      return JSON.parse(imagesField);
    }
    
    return [];
  } catch (error) {
    console.error('Error parsing images:', error);
    return [];
  }
}

/**
 * Parse sizes JSON field
 */
export function parseSizes(sizesField) {
  if (!sizesField) return [];
  
  try {
    // If it's already an array, return it
    if (Array.isArray(sizesField)) return sizesField;
    
    // If it's a JSON string, parse it
    if (typeof sizesField === 'string') {
      return JSON.parse(sizesField);
    }
    
    return [];
  } catch (error) {
    console.error('Error parsing sizes:', error);
    return ['S', 'M', 'L', 'XL']; // Default sizes
  }
}

/**
 * Get primary image from images array or field
 */
export function getPrimaryImage(product) {
  if (!product) return '/placeholder-product.png';
  
  // If product has image_url field (singular), use it
  if (product.image_url) return product.image_url;
  
  // Otherwise parse images array and get first one
  const images = parseImages(product.images);
  return images[0] || '/placeholder-product.png';
}