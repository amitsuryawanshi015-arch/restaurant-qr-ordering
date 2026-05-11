'use client'

import { CheckCircle2, Clock, Utensils } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrderSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  orderNumber: string
}

export function OrderSuccessModal({ isOpen, onClose, orderNumber }: OrderSuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-3xl p-8 w-full max-w-sm text-center animate-in zoom-in-95 fade-in duration-300">
        {/* Success Animation */}
        <div className="relative mb-6">
          <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full flex items-center justify-center">
            <div className="w-16 h-16 bg-green-500/30 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
          </div>
          
          {/* Confetti dots */}
          <div className="absolute top-0 left-1/4 w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
          <div className="absolute top-2 right-1/4 w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="absolute bottom-2 left-1/3 w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
          <div className="absolute bottom-0 right-1/3 w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
        
        <h2 className="text-2xl font-bold text-foreground mb-2">Order Placed!</h2>
        <p className="text-muted-foreground mb-6">
          Your delicious food is being prepared
        </p>
        
        {/* Order number */}
        <div className="bg-secondary rounded-xl p-4 mb-6">
          <p className="text-muted-foreground text-sm mb-1">Order Number</p>
          <p className="text-2xl font-bold text-primary tracking-wider">{orderNumber}</p>
        </div>
        
        {/* Estimated time */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-5 h-5" />
            <span className="text-sm">15-20 min</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Utensils className="w-5 h-5" />
            <span className="text-sm">Table 12</span>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors active:scale-[0.98]"
        >
          Done
        </button>
      </div>
    </div>
  )
}
