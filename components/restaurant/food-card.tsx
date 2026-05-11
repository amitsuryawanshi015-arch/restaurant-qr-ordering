'use client'

import { Plus, Minus, Flame, Leaf, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { MenuItem } from '@/lib/menu-data'
import { useCartStore } from '@/lib/cart-store'

interface FoodCardProps {
  item: MenuItem
}

export function FoodCard({ item }: FoodCardProps) {
  const { items, addItem, updateQuantity } = useCartStore()
  const cartItem = items.find((i) => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border group hover:border-primary/30 transition-all">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {item.isBestseller && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
              <Star className="w-3 h-3 fill-current" />
              Bestseller
            </span>
          )}
          {item.isSpicy && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-destructive text-destructive-foreground text-xs font-semibold rounded-full">
              <Flame className="w-3 h-3" />
              Spicy
            </span>
          )}
        </div>
        
        {/* Veg indicator */}
        <div className="absolute top-2 right-2">
          <div className={cn(
            'w-5 h-5 rounded border-2 flex items-center justify-center',
            item.isVeg 
              ? 'border-green-500 bg-green-500/20' 
              : 'border-red-500 bg-red-500/20'
          )}>
            <div className={cn(
              'w-2 h-2 rounded-full',
              item.isVeg ? 'bg-green-500' : 'bg-red-500'
            )} />
          </div>
        </div>
      </div>
      
      <div className="p-3">
        <h3 className="font-semibold text-foreground text-base leading-tight mb-1">
          {item.name}
        </h3>
        <p className="text-muted-foreground text-xs line-clamp-2 mb-3">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            ${item.price.toFixed(2)}
          </span>
          
          {quantity === 0 ? (
            <button
              onClick={() => addItem(item)}
              className="flex items-center gap-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-primary rounded-lg">
              <button
                onClick={() => updateQuantity(item.id, quantity - 1)}
                className="p-2 text-primary-foreground hover:bg-primary/80 rounded-l-lg transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-primary-foreground font-bold min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, quantity + 1)}
                className="p-2 text-primary-foreground hover:bg-primary/80 rounded-r-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
