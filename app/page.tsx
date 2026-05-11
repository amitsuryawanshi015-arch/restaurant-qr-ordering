'use client'

import { useState } from 'react'
import { Header } from '@/components/restaurant/header'
import { CategoryTabs } from '@/components/restaurant/category-tabs'
import { MenuGrid } from '@/components/restaurant/menu-grid'
import { FloatingCartButton } from '@/components/restaurant/floating-cart-button'
import { CartSheet } from '@/components/restaurant/cart-sheet'
import { OrderSuccessModal } from '@/components/restaurant/order-success-modal'
import { CallWaiterModal } from '@/components/restaurant/call-waiter-modal'
import { useCartStore } from '@/lib/cart-store'

function generateOrderNumber(): string {
  return `GF${Math.random().toString(36).substring(2, 6).toUpperCase()}`
}

export default function RestaurantOrderPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState<{ isOpen: boolean; orderNumber: string }>({
    isOpen: false,
    orderNumber: '',
  })
  
  const clearCart = useCartStore((state) => state.clearCart)

  const handlePlaceOrder = () => {
    const orderNumber = generateOrderNumber()
    setIsCartOpen(false)
    clearCart()
    setOrderSuccess({ isOpen: true, orderNumber })
  }

  const handleCloseOrderSuccess = () => {
    setOrderSuccess({ isOpen: false, orderNumber: '' })
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      <Header onCallWaiter={() => setIsWaiterModalOpen(true)} />
      
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      
      <MenuGrid activeCategory={activeCategory} />
      
      <FloatingCartButton onClick={() => setIsCartOpen(true)} />
      
      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />
      
      <OrderSuccessModal
        isOpen={orderSuccess.isOpen}
        onClose={handleCloseOrderSuccess}
        orderNumber={orderSuccess.orderNumber}
      />
      
      <CallWaiterModal
        isOpen={isWaiterModalOpen}
        onClose={() => setIsWaiterModalOpen(false)}
      />
    </div>
  )
}
