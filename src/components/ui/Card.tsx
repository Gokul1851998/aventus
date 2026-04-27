// src/components/ui/Card.tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div 
      className={`
        relative 
        w-full 
        flex flex-row             /* Ensures side-by-side alignment */
        items-stretch            /* Makes sidebar and content same height */
        overflow-hidden          /* Clips the sidebar to the border radius */
        border shadow-sm 
        transition-all duration-300 
        hover:shadow-md
        ${className}
      `}
      style={{ 
        // Increased opacity to 95% to ensure text has a solid background to sit on
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 95%, transparent)',
        borderColor: 'var(--color-border)',
        borderRadius: 'var(--border-radius, 12px)' 
      }}
    >
      {children}
    </div>
  );
};