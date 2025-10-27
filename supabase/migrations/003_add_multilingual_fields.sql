-- Add multilingual name fields to products table if they don't exist
ALTER TABLE products ADD COLUMN IF NOT EXISTS name_ru TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS name_ky TEXT;

-- Add multilingual description fields to products table if they don't exist
ALTER TABLE products ADD COLUMN IF NOT EXISTS description_ru TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS description_ky TEXT;

-- Update existing products with Russian translations
UPDATE products 
SET 
  name_ru = 'Средство для мытья посуды Elita',
  description_ru = 'Экологически чистое средство для мытья посуды с лимонным ароматом'
WHERE id = 'bb3108ac-d33d-4a81-ba74-db71d3b802bd' AND name_ru IS NULL;

UPDATE products 
SET 
  name_ru = 'Жидкое мыло Elita',
  description_ru = 'Натуральное жидкое мыло с экстрактом алоэ вера для чувствительной кожи'
WHERE id = 'a1b2c3d4-e5f6-7890-g1h2-i3j4k5l6m7n8' AND name_ru IS NULL;

UPDATE products 
SET 
  name_ru = 'Порошок для стирки Elita',
  description_ru = 'Гипоаллергенный порошок для стирки деликатных тканей без фосфатов'
WHERE id = 'c1d2e3f4-g5h6-7890-i1j2-k3l4m5n6o7p8' AND name_ru IS NULL;

-- Update existing products with Kyrgyz translations
UPDATE products 
SET 
  name_ky = 'Elita ыдыс жуу үчүн средствосу',
  description_ky = 'Лимондун ароматы менен жасалган экологиялык таза ыдыс жуу средствосу'
WHERE id = 'bb3108ac-d33d-4a81-ba74-db71d3b802bd' AND name_ky IS NULL;

UPDATE products 
SET 
  name_ky = 'Elita сабыны',
  description_ky = 'Сезондуу терүү үчүн алоэ вера экстракты менен жасалган натурал сабын'
WHERE id = 'a1b2c3d4-e5f6-7890-g1h2-i3j4k5l6m7n8' AND name_ky IS NULL;

UPDATE products 
SET 
  name_ky = 'Elita жуу порошогу',
  description_ky = 'Фосфаттарсыз сезондуу маталарды жуу үчүн гипоаллергендүү порошок'
WHERE id = 'c1d2e3f4-g5h6-7890-i1j2-k3l4m5n6o7p8' AND name_ky IS NULL;

-- Update existing products with Russian descriptions
UPDATE products 
SET 
  description_ru = 'Экологически чистое средство для мытья посуды с лимонным ароматом'
WHERE id = 'bb3108ac-d33d-4a81-ba74-db71d3b802bd' AND description_ru IS NULL;

-- Update existing products with Kyrgyz descriptions
UPDATE products 
SET 
  description_ky = 'Лимондун ароматы менен жасалган экологиялык таза ыдыс жуу средствосу'
WHERE id = 'bb3108ac-d33d-4a81-ba74-db71d3b802bd' AND description_ky IS NULL;
