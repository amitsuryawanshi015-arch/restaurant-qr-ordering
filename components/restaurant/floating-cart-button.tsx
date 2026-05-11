'use client'

import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { cn } from '@/lib/utils'

interface FloatingCartButtonProps {
  onClick: () => void
}

export function FloatingCartButton({ onClick }: FloatingCartButtonProps) {
  const { getTotalItems, getTotalPrice } = useCartStore()
  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  if (totalItems === 0) return null

  return (
    <button
      onClick={onClick}
      className={cn(
        'fixed bottom-6 left-4 right-4 z-50',
        'flex items-center justify-between',
        'px-5 py-4 rounded-2xl',
        'bg-primary text-primary-foreground',
        'shadow-2xl shadow-primary/30',
        'hover:bg-primary/90 transition-all',
        'active:scale-[0.98]',
        'animate-in slide-in-from-bottom-4 duration-300'
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-background text-primary text-xs font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        </div>
        <span className="font-semibold">View Cart</span>
      </div>
      <span className="text-lg font-bold">${totalPrice.toFixed(2)}</span>
    </button>
  )
}
