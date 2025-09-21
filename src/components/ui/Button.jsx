import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'default', 
  disabled = false, 
  loading = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50',
    secondary: 'bg-bg text-text border border-border hover:bg-border focus:ring-primary/50',
    outline: 'border border-border text-text hover:bg-bg focus:ring-primary/50',
    destructive: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500/50',
  }
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    default: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}
      {children}
    </button>
  )
}

export default Button