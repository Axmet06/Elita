// Mock API for products
const MOCK_API_URL = 'https://68f6217e6b852b1d6f1624d8.mockapi.io/api/products';

export const productsApi = {
  // Получение всех продуктов
  async getProducts() {
    try {
      console.log('🔍 Fetching products from Mock API...');
      
      const response = await fetch(MOCK_API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      console.log(`✅ Successfully fetched ${data?.length || 0} products`);
      return { success: true, products: data ?? [] };
    } catch (error) {
      console.error('💥 Error fetching products:', error);

      // Обработка сетевых ошибок
      const isNetworkError =
        error.message.includes('Failed to fetch') ||
        error.message.includes('ERR_NAME_NOT_RESOLVED') ||
        error.message.includes('fetch failed') ||
        error.message === 'TypeError: Failed to fetch';

      return {
        success: false,
        error: isNetworkError
          ? 'Не удалось подключиться к Mock API. Проверьте URL и сетевое соединение.'
          : error.message,
        networkError: isNetworkError,
      };
    }
  },

  // Получение продукта по ID
  async getProductById(id) {
    try {
      if (!id) throw new Error('Product ID is required');

      console.log(`🔍 Fetching product with ID: ${id}`);
      
      const response = await fetch(`${MOCK_API_URL}/${id}`);
      
      // If the product is not found, return success: false so the calling component can handle fallback
      if (response.status === 404) {
        console.log(`Product with ID ${id} not found in Mock API`);
        return { success: false, product: null };
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      console.log('✅ Successfully fetched product');
      return { success: true, product: data };
    } catch (error) {
      console.error('💥 Error fetching product:', error);

      const isNetworkError =
        error.message.includes('Failed to fetch') ||
        error.message.includes('ERR_NAME_NOT_RESOLVED') ||
        error.message.includes('fetch failed') ||
        error.message === 'TypeError: Failed to fetch';

      return {
        success: false,
        error: isNetworkError
          ? 'Не удалось подключиться к Mock API. Проверьте URL и сетевое соединение.'
          : error.message,
        networkError: isNetworkError,
      };
    }
  },
};