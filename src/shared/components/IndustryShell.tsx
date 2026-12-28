import React from 'react';
import { Link } from 'react-router-dom';
import { IndustryErrorBoundary } from './IndustryErrorBoundary';
import { DemoConversionBar } from './DemoConversionBar';
import { BrandAssistantDrawer } from '../assistant/BrandAssistantDrawer';
import { BRAND_ASSISTANTS } from '../../data/brand-assistants';
import { useBrandTheme } from '../theme/useBrandTheme';

interface IndustryShellProps {
  brandId: string;
  brandName: string;
  categoryName: string;
  bg?: string;
  text?: string;
  fontBody?: string;
  children: React.ReactNode;
}

const DARK_DEFAULT_BRANDS = new Set(['jewellery', 'gym']);

/**
 * Shared shell for the 13 redesigned industry experiences.
 * Brand palettes, display/body typography and Light/Dark tokens live in
 * src/styles/industries.css and are driven by [data-brand] + [data-theme].
 */
export const IndustryShell: React.FC<IndustryShellProps> = ({
  brandId,
  brandName,
  categoryName,
  children,
}) => {
  const defaultTheme = DARK_DEFAULT_BRANDS.has(brandId) ? 'dark' : 'light';
  const { preference, resolved, setPreference } = useBrandTheme(brandId, defaultTheme);

  return (
    <IndustryErrorBoundary
      industryName={brandName}
      fallbackAction={
        <Link
          to="/categories"
          className="rounded-sm border border-[#34312B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F2EA]"
        >
          Back to showroom
        </Link>
      }
    >
      <div data-brand={brandId} data-theme={resolved} className="ik-root min-h-screen w-full">
        <DemoConversionBar
          brandName={brandName}
          categoryName={categoryName}
          position="top"
          themePreference={preference}
          onThemeChange={setPreference}
        />
        {children}
        {BRAND_ASSISTANTS[brandId] && (
          <BrandAssistantDrawer config={BRAND_ASSISTANTS[brandId]} />
        )}
      </div>
    </IndustryErrorBoundary>
  );
};
