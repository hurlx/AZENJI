"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiLoader, FiArrowLeft } from "react-icons/fi";
import { createClient } from "@/app/utils/supabase/client";
// Helper functions for parsing arrays
const parseImages = (imagesField) => {
  if (!imagesField) return [];
  if (Array.isArray(imagesField)) return imagesField;
  try {
    if (typeof imagesField === 'string') {
      return JSON.parse(imagesField);
    }
  } catch {
    return [];
  }
  return [];
};

const parseSizes = (sizesField) => {
  if (!sizesField) return ['S', 'M', 'L', 'XL'];
  if (Array.isArray(sizesField)) return sizesField;
  try {
    if (typeof sizesField === 'string') {
      return JSON.parse(sizesField);
    }
  } catch {
    return ['S', 'M', 'L', 'XL'];
  }
  return ['S', 'M', 'L', 'XL'];
};

const getPrimaryImage = (product) => {
  if (!product) return '/placeholder-product.png';
  if (product.image_url) return product.image_url;
  const images = parseImages(product.images);
  return images[0] || '/placeholder-product.png';
};

export default function ProductPage({ params }) {
  const router = useRouter();
  const { id } = params;
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    async function loadProduct() {
      const supabase = createClient();
      
      try {
        setLoading(true);
        setError(null);
        
        // Try to fetch by slug first, fallback to ID
        let productData;
        
        let { data, error: fetchError } = await supabase
          .from('products')
          .select('*')
          .eq('slug', id)
          .eq('active', true)
          .single();
        
        if (fetchError || !data) {
          // Try by ID
          const result = await supabase
            .from('products')
            .select('*')
            .eq('id', id)
            .eq('active', true)
            .single();
          
          data = result.data;
          fetchError = result.error;
        }
        
        if (fetchError || !data) {
          throw new Error("Product not found");
        }
        
        setProduct(data);
        
        // Set default size (first available size)
        const sizes = parseSizes(data.sizes);
        if (sizes.length > 0) {
          setSelectedSize(sizes[0]);
        }
      } catch (err) {
        console.error("Error loading product:", err);
        setError(err.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      loadProduct();
    }
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FiLoader className="animate-spin text-gray-400" size={48} />
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <p className="text-red-600 font-bold mb-4 text-center">
          {error || "Product not found"}
        </p>
        <button 
          onClick={() => router.back()}
          className="px-6 py-2 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  const images = parseImages(product.images);
  const sizes = parseSizes(product.sizes);
  const currentImage = images[selectedImageIndex] || getPrimaryImage(product);

  return (
    <section className="min-h-screen text-black px-6 md:px-16 py-20 flex flex-col lg:flex-row items-center justify-between gap-16">

      {/* Product Image */}
      <div className="flex-1 flex flex-col justify-center gap-4">
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-4"
        >
          <FiArrowLeft size={20} />
          <span className="text-sm font-medium">Back</span>
        </button>

        {/* Main Image */}
        <div className="relative w-full max-w-[550px] aspect-square mx-auto">
          <Image
            src={currentImage}
            alt={product.name}
            fill
            className="object-cover rounded-2xl shadow-lg hover:scale-105 transition-all duration-500"
            priority
          />
        </div>

        {/* Image Thumbnails (if multiple images) */}
        {images.length > 1 && (
          <div className="flex gap-2 justify-center mt-4">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImageIndex === index 
                    ? "border-black scale-105" 
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 max-w-lg space-y-6">
        {/* New Badge */}
        {product.is_new && (
          <span className="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
            New Arrival
          </span>
        )}

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          {product.name}
        </h1>

        {product.description && (
          <p className="text-lg font-satoshi-variable text-gray-600 leading-relaxed">
            {product.description}
          </p>
        )}

        {/* Category */}
        {product.category && (
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            Category: <span className="font-semibold text-black">{product.category}</span>
          </p>
        )}

        {/* Collection Link */}
        {product.collection && (
          <button
            onClick={() => router.push('/collections')}
            className="text-sm text-gray-600 hover:text-black transition-colors underline"
          >
            Part of {product.collection.name} →
          </button>
        )}

        {/* Price */}
        {product.price && (
          <p className="text-3xl font-semibold">
            ${parseFloat(product.price).toFixed(2)}
          </p>
        )}

        {/* Size Selector */}
        {sizes.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-800 mb-3 uppercase tracking-wide">
              Select Size
            </h3>
            <div className="flex gap-3 flex-wrap">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-10 py-2 rounded-lg border transition-all ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Status */}
        {product.status && (
          <p className="text-sm">
            Status: <span className={`font-semibold ${
              product.status.toLowerCase() === 'in stock' 
                ? 'text-green-600' 
                : 'text-red-600'
            }`}>
              {product.status}
            </span>
          </p>
        )}

        {/* Add to Cart */}
        <div className="pt-6 flex font-satoshi-variable gap-4">
          <button 
            className="flex-1 bg-black text-white py-4 rounded-lg font-medium text-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={product.status?.toLowerCase() === 'out of stock'}
          >
            {product.status?.toLowerCase() === 'out of stock' ? 'Out of Stock' : 'Add to Bag'}
          </button>
          <button className="border border-gray-300 px-10 py-4 rounded-lg font-medium hover:border-black transition-all duration-300">
            Favorite ♡
          </button>
        </div>

        {/* Product Info */}
        <div className="pt-8 border-t font-satoshi-bold border-gray-200">
          <p className="text-sm text-gray-500 leading-relaxed">
            Free shipping & returns on all orders. 100% cotton. Wash cold, dry
            low. Designed for movement and comfort.
          </p>
        </div>

        {/* Additional Product Details */}
        <div className="pt-4 space-y-2 text-sm text-gray-600">
          <p>
            <span className="font-semibold">Product ID:</span> {product.id}
          </p>
          {product.slug && (
            <p>
              <span className="font-semibold">SKU:</span> {product.slug}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}