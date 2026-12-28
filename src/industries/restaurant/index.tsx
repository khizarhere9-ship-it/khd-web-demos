import React from 'react';
import { Link } from 'react-router-dom';
import './styles/global.css';
import RestaurantApp from './App';
import { DemoConversionBar } from '../../shared/components/DemoConversionBar';
import { IndustryErrorBoundary } from '../../shared/components/IndustryErrorBoundary';
import { useBrandTheme } from '../../shared/theme/useBrandTheme';

/**
 * Isolated wrapper mounting the existing k_H Restaurant website at /restaurant/*.
 * Original standalone kh-restaurant project and kh-restaurant-cart-v1 storage remain untouched.
 */
export default function RestaurantIndustryRoute() {
  const { preference, resolved, setPreference } = useBrandTheme('restaurant', 'dark');

  return (
    <IndustryErrorBoundary
      industryName="k_H Fire-Crafted Kitchen"
      fallbackAction={<Link to="/categories" className="underline">Return to categories</Link>}
    >
      <div data-brand="restaurant" data-theme={resolved} className="relative min-h-screen">
        <RestaurantApp />
        <DemoConversionBar
          brandName="k_H Fire-Crafted Kitchen"
          categoryName="Fast Food / Restaurant"
          position="bottom-left"
          themePreference={preference}
          onThemeChange={setPreference}
        />
      </div>
    </IndustryErrorBoundary>
  );
}
