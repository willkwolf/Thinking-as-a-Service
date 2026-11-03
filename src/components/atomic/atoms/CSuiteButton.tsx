import React from 'react';

export interface CSuiteButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline';
  href?: string;
  children: React.ReactNode;
}

/**
 * CSuiteButton: High-ticket executive action primitive.
 * Avoids consumer SaaS gradients; employs clean architectural borders and hover inversions.
 */
export function CSuiteButton({
  variant = 'outline',
  href,
  children,
  className = '',
  ...props
}: CSuiteButtonProps) {
  const combinedClass = `atom-csuite-btn atom-csuite-btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        data-atomic="atom-csuite-btn"
        href={href}
        className={combinedClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      data-atomic="atom-csuite-btn"
      type="button"
      className={combinedClass}
      {...props}
    >
      {children}
    </button>
  );
}
