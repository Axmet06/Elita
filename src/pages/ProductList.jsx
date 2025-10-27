import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonLoading from '../components/SkeletonLoading';
import { productsApi } from '../api/products';
import seedProducts from '../../seed/products.json';

const ProductList = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get search query from URL
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    // Apply filters when products, selectedCategory, or searchQuery changes
    let filtered = products;
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => {
        const category = (product.category || product.Category || 'other').toString().toLowerCase().trim();
        const selected = selectedCategory.toString().toLowerCase().trim();
        return category === selected;
      });
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(product => {
        const nameRu = (product.name_ru || product[`name_ru`] || '').toLowerCase();
        const nameKy = (product.name_ky || product[`name_ky`] || '').toLowerCase();
        const descriptionRu = (product.description_ru || product[`description_ru`] || '').toLowerCase();
        const descriptionKy = (product.description_ky || product[`description_ky`] || '').toLowerCase();
        
        return (
          nameRu.includes(query) ||
          nameKy.includes(query) ||
          descriptionRu.includes(query) ||
          descriptionKy.includes(query)
        );
      });
    }
    
    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchQuery]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null); // Clear previous errors
      console.log('🔄 Fetching products...');
      
      const result = await productsApi.getProducts();
      console.log('📥 Products API result:', result);
      
      if (result.success && result.products && result.products.length > 0) {
        console.log(`✅ Received ${result.products.length} products from Supabase`);
        // Combine Supabase products with seed products to ensure all products are shown
        // Remove duplicates by ID (convert to string for comparison)
        const supabaseProductIds = new Set(result.products.map(p => String(p.id)));
        const additionalSeedProducts = seedProducts.filter(
          seedProduct => !supabaseProductIds.has(String(seedProduct.id))
        );
        
        setProducts([...result.products, ...additionalSeedProducts]);
      } else {
        console.log('⚠️ No products received from Supabase, using seed products');
        // Fallback to seed products if no products in Supabase
        setProducts(seedProducts);
        if (result.networkError) {
          setError(t('networkError'));
        } else if (!result.success) {
          setError(result.error);
        }
      }
    } catch (err) {
      console.error('💥 Error in fetchProducts:', err);
      // Fallback to seed products in case of error
      setProducts(seedProducts);
      setError(t('networkError'));
    } finally {
      setTimeout(() => setLoading(false), 500); // Small delay for better UX
    }
  };

  // Extract unique categories from products
  const getCategories = () => {
    const categories = products.map(product => {
      // Try different possible category field names
      return product.category || product.Category || t('other');
    });
    
    // Add 'all' category and remove duplicates
    const uniqueCategories = ['all', ...new Set(categories)];
    return uniqueCategories;
  };

  // Translate category names
  const translateCategory = (category) => {
    if (category === 'all') return t('allCategories');
    if (category === 'Мыло') return t('soap');
    if (category === 'Порошок') return t('powder');
    if (category === 'Чистящие средства') return t('cleaningSupplies');
    return category;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-10 bg-[#E0F2FE] rounded mb-8 animate-pulse w-1/3"></div>
        
        {/* Category Filter Buttons Skeleton */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="h-10 w-24 bg-[#E0F2FE] rounded-full animate-pulse"></div>
          ))}
        </div>
        
        <SkeletonLoading />
      </div>
    );
  }

  const categories = getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0F172A] mb-8 text-center">
        {searchQuery ? `${t('searchResults')}: "${searchQuery}"` : t('products')}
      </h1>
      
      {/* Category Filter Buttons */}
      <div className="flex justify-center gap-2 mb-8 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-1 py-1 rounded-xl transition-colors ${
              selectedCategory === category
                ? 'bg-[#0EA5E9] text-white'
                : 'bg-[#E0F2FE] text-[#0F172A] hover:bg-[#0EA5E9] hover:text-white'
            }`}
          >
            {translateCategory(category)}
          </button>
        ))}
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="mb-8 p-6 bg-[#FDE047] border-l-4 border-[#0F172A] rounded-r-xl animate-fadeIn">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-[#0F172A]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-[#0F172A]">
                <span className="font-medium">{error}</span>
              </p>
            </div>
          </div>
        </div>
      )}
      
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-[#64748B]">
            {searchQuery ? t('noSearchResults') : t('noProductsFound')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            // Using index as a secondary key to ensure uniqueness
            <div key={`${product.id}-${index}`} className="animate-fadeIn" style={{animationDelay: `${index * 100}ms`}}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;