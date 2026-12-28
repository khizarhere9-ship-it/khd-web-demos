import React from 'react';

/**
 * Solid-surface skeleton loaders for KH Digital Showroom.
 * Strictly zero CSS gradients and zero shimmer gradients (Part 28).
 */
export const ShowroomHomeSkeleton: React.FC = () => (
  <div
    className="min-h-screen bg-[#0B0B0B] px-4 py-8 sm:px-6 lg:px-8"
    role="status"
    aria-label="Loading page"
  >
    <div className="mx-auto max-w-7xl space-y-10">
      <div className="h-12 w-full rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="h-5 w-40 rounded-sm bg-[#202020] animate-pulse motion-reduce:animate-none" />
          <div className="h-14 w-full rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
          <div className="h-14 w-4/5 rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
          <div className="h-20 w-full rounded-sm bg-[#202020] animate-pulse motion-reduce:animate-none" />
          <div className="flex gap-3">
            <div className="h-11 w-44 rounded-sm bg-[#202020] animate-pulse motion-reduce:animate-none" />
            <div className="h-11 w-40 rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
          </div>
        </div>
        <div className="aspect-[4/3] w-full rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none lg:col-span-6" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-64 rounded-sm border border-[#34312B] bg-[#151515] animate-pulse motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  </div>
);

export const RestaurantRouteSkeleton: React.FC = () => (
  <div
    className="min-h-screen bg-[#0B0B0B] px-4 py-8"
    role="status"
    aria-label="Loading k_H Restaurant demo"
  >
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="h-14 w-full rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="aspect-[16/11] w-full rounded-md bg-[#151515] animate-pulse motion-reduce:animate-none lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <div className="h-6 w-44 rounded-sm bg-[#202020] animate-pulse motion-reduce:animate-none" />
          <div className="h-16 w-full rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
          <div className="h-16 w-3/4 rounded-sm bg-[#151515] animate-pulse motion-reduce:animate-none" />
          <div className="h-12 w-48 rounded-sm bg-[#202020] animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  </div>
);
