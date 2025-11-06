'use client'

import { forwardRef, HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'interactive' | 'compact'
  padding?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = 'rounded-2xl border'
    
    const variants = {
      default: 'bg-[#181818] border-gray-800',
      interactive: 'bg-[#181818] border-gray-800 hover:border-gray-700 hover:shadow-lg transition-all duration-200 ease-out cursor-pointer',
      compact: 'bg-[#181818] border-gray-800 p-4'
    }
    
    const paddings = {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8'
    }
    
    const classes = `${baseClasses} ${variants[variant]} ${paddings[padding]} ${className}`
    
    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export default Card