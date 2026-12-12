import type { ReactNode } from 'react';

interface SectionSkeletonProps {
  children?: ReactNode;
}

export function SectionSkeleton({ children }: SectionSkeletonProps) {
  return (
    <div className="section-skeleton" aria-hidden="true">
      <div className="skeleton-line skeleton-line--headline" />
      <div className="skeleton-line skeleton-line--subhead" />
      <div className="skeleton-line skeleton-line--text" />
      <div className="skeleton-line skeleton-line--text short" />
      {children}
    </div>
  );
}
