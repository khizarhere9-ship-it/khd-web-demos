import React from 'react';

interface Product3DStageProps {
  image: string;
  name: string;
  badgeText?: string;
  sizeLabel?: string;
  addonCount?: number;
}

/**
 * Clean, high-resolution photographic product presentation.
 * All decorative orbital rings, curved lines, and fake 3D frames removed.
 */
export const Product3DStage: React.FC<Product3DStageProps> = ({
  image,
  name,
  badgeText,
  sizeLabel,
  addonCount = 0,
}) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-kh-border bg-kh-black">
      <div className="group relative aspect-square w-full overflow-hidden bg-kh-black sm:aspect-[4/4]">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-kh-black/90 to-transparent"
        />
        {badgeText && (
          <span className="absolute left-3 top-3 rounded-sm bg-kh-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-kh-cream">
            {badgeText}
          </span>
        )}
      </div>

      {/* Clean Selected Option Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-kh-border bg-kh-charcoal/80 px-4 py-3 text-xs">
        <span className="font-semibold text-kh-yellow">
          {sizeLabel ?? 'Standard'}
        </span>
        <span className="text-kh-muted tabular-nums">
          {addonCount > 0
            ? `${addonCount} ${addonCount === 1 ? 'add-on' : 'add-ons'} selected`
            : 'No extra add-ons'}
        </span>
      </div>
    </div>
  );
};
