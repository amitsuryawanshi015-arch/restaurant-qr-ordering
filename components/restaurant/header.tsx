'use client'

import { MapPin, Bell } from 'lucide-react'

interface HeaderProps {
  onCallWaiter: () => void
}

export function Header({ onCallWaiter }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">GF</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">The Golden Fork</h1>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>Table 12</span>
            </div>
          </div>
        </div>
        
        <button
          onClick={onCallWaiter}
          className="flex items-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors"
        >
          <Bell className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Call Waiter</span>
        </button>
      </div>
    </header>
  )
}
