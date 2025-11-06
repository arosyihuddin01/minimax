'use client'

import { forwardRef } from 'react'
import { LucideIcon } from 'lucide-react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      icon: Icon,
      iconPosition = 'left',
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    
    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="form-label"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {Icon && iconPosition === 'left' && (
            <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={`input-field ${
              Icon && iconPosition === 'left' ? 'pl-12' : ''
            } ${
              Icon && iconPosition === 'right' ? 'pr-12' : ''
            } ${
              error ? 'error' : ''
            } ${className}`}
            {...props}
          />
          
          {Icon && iconPosition === 'right' && (
            <Icon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
          )}
        </div>
        
        {error && (
          <p className="text-sm text-error-500">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input