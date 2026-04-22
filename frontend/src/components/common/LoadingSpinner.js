import React from 'react';

export const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className={`${sizes[size]} border-2 border-gray-200 border-t-dark rounded-full animate-spin`} />
      {text && <p className="text-xs tracking-widest uppercase text-gray-400 font-body">{text}</p>}
    </div>
  );
};

export const ProductSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 aspect-[3/4] w-full" />
    <div className="pt-4 space-y-2">
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/4" />
    </div>
  </div>
);

export default LoadingSpinner;
