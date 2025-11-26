import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, className = '' }) => {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-md bg-white min-h-[600px] rounded-3xl shadow-xl overflow-hidden flex flex-col relative ${className}`}>
        {children}
      </div>
    </div>
  );
};
