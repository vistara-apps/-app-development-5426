import React from 'react'

const Input = ({ 
  label, 
  error, 
  className = '', 
  variant = 'default',
  ...props 
}) => {
  const baseClasses = 'w-full rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50'
  
  const variants = {
    default: 'px-3 py-2 border-border bg-surface focus:border-primary',
    textarea: 'px-3 py-2 border-border bg-surface focus:border-primary resize-vertical min-h-[100px]',
  }

  const inputClasses = `
    ${baseClasses}
    ${variants[variant]}
    ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  const Component = variant === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <Component
        className={inputClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

export default Input