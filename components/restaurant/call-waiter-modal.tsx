'use client'

import { Bell, X, MessageSquare, HelpCircle, CreditCard, Utensils } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CallWaiterModalProps {
  isOpen: boolean
  onClose: () => void
}

const waiterOptions = [
  { id: 'assistance', icon: HelpCircle, label: 'General Assistance', description: 'Need help with something?' },
  { id: 'bill', icon: CreditCard, label: 'Request Bill', description: 'Ready to pay?' },
  { id: 'refill', icon: Utensils, label: 'Refill Request', description: 'Water, napkins, etc.' },
  { id: 'special', icon: MessageSquare, label: 'Special Request', description: 'Allergies, modifications' },
]

export function CallWaiterModal({ isOpen, onClose }: CallWaiterModalProps) {
  const handleOptionClick = (optionId: string) => {
    // In a real app, this would send a notification to the waiter
    console.log('Calling waiter for:', optionId)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-3xl w-full max-w-sm animate-in slide-in-from-bottom-4 fade-in duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Call Waiter</h2>
              <p className="text-xs text-muted-foreground">How can we help?</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        
        {/* Options */}
        <div className="p-4 space-y-2">
          {waiterOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              className="w-full flex items-center gap-4 p-4 bg-secondary hover:bg-secondary/80 rounded-xl transition-colors text-left group"
            >
              <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <option.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{option.label}</p>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </div>
            </button>
          ))}
        </div>
        
        {/* Footer */}
        <div className="p-4 pt-0">
          <p className="text-center text-xs text-muted-foreground">
            A waiter will be with you shortly
          </p>
        </div>
      </div>
    </div>
  )
}
