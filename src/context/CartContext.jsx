// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  // Инициализируем корзину сразу из localStorage
  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem('elita_cart')
      return storedCart ? JSON.parse(storedCart) : []
    } catch (error) {
      console.error('Ошибка загрузки корзины:', error)
      return []
    }
  })

  const [isInitialized, setIsInitialized] = useState(false)

  // Отмечаем, что корзина загружена
  useEffect(() => {
    setIsInitialized(true)
  }, [])

  // Сохраняем корзину в localStorage только после инициализации
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('elita_cart', JSON.stringify(cart))
        console.log('✅ Корзина сохранена:', cart.length, 'товаров')
      } catch (error) {
        console.error('❌ Ошибка сохранения корзины:', error)
      }
    }
  }, [cart, isInitialized])

  // Добавить товар в корзину
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        )
      } else {
        return [...prev, { ...product, quantity }]
      }
    })
  }

  // Удалить товар из корзины
  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  // Изменить количество товара
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  // Очистить корзину
  const clearCart = () => {
    setCart([])
    localStorage.removeItem('elita_cart')
  }

  // Получить общее количество товаров
  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  // Получить общую сумму
  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.quantity * item.price), 0)
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}

// Хук для использования контекста
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider')
  }
  return context
}