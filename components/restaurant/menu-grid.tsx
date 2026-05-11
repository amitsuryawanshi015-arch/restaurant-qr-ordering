'use client'

import { FoodCard } from './food-card'
import { menuItems } from '@/lib/menu-data'

interface MenuGridProps {
  activeCategory: string
}

export function MenuGrid({ activeCategory }: MenuGridProps) {
  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className="px-4 py-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {filteredItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No items found in this category</p>
        </div>
      )}
    </div>
  )
}
