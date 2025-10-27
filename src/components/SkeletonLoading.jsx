import React from 'react';

const SkeletonLoading = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-water overflow-hidden border border-[#E0F2FE] animate-pulse">
          {/* Image skeleton */}
          <div className="h-64 bg-[#E0F2FE]"></div>
          
          <div className="p-6">
            {/* Title skeleton */}
            <div className="h-6 bg-[#E0F2FE] rounded mb-4"></div>
            
            {/* Description skeleton */}
            <div className="h-4 bg-[#E0F2FE] rounded mb-2"></div>
            <div className="h-4 bg-[#E0F2FE] rounded mb-4 w-3/4"></div>
            
            {/* Price and rating skeleton */}
            <div className="flex justify-between items-center mb-4">
              <div className="h-8 w-24 bg-[#E0F2FE] rounded"></div>
              <div className="h-6 w-16 bg-[#E0F2FE] rounded-full"></div>
            </div>
            
            {/* Buttons skeleton */}
            <div className="flex space-x-2">
              <div className="flex-1 h-12 bg-[#E0F2FE] rounded-xl"></div>
              <div className="flex-1 h-12 bg-[#E0F2FE] rounded-xl"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoading;