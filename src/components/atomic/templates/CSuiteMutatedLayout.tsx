import React from 'react';
import { KineticCursor } from '../atoms/KineticCursor';
import { useSmoothScroll } from '../../../hooks/useSmoothScroll';

export interface CSuiteMutatedLayoutProps {
  header: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
  className?: string;
}

/**
 * CSuiteMutatedLayout: Master architectural page template.
 * Injects kinetic cursor, Lenis inertial smooth scrolling, and obsidian atmosphere.
 */
export function CSuiteMutatedLayout({
  header,
  children,
  footer,
  className = '',
}: CSuiteMutatedLayoutProps) {
  // Initialize Lenis smooth scroll
  useSmoothScroll();

  return (
    <div
      data-atomic="template-csuite"
      className={`template-csuite-mutated ${className}`.trim()}
    >
      <KineticCursor />
      {header}
      <main id="main-content">
        {children}
      </main>
      {footer}
    </div>
  );
}
