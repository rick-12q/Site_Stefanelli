import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  variant = 'light',
  className = '',
}) => {
  const variantClasses =
    variant === 'dark' ? 'glass-surface-dark text-[#F6F4F0]' : 'glass-surface-light text-[#1C1917]';

  return (
    <div className={`rounded-2xl transition-colors duration-200 ${variantClasses} ${className}`}>
      {children}
    </div>
  );
};
