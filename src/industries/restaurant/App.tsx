import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { FlyingCartEffects } from './components/FlyingCartEffects';
import { CartDrawer } from './cart/CartDrawer';
import { ChefJuniorDrawer } from './assistant/ChefJuniorDrawer';
import { HeroSection } from './sections/HeroSection';
import { SignatureShowcase } from './sections/SignatureShowcase';
import { MenuSection } from './sections/MenuSection';
import { AboutSection, OffersSection } from './sections/OffersAndAbout';
import { GallerySection, ReviewsSection } from './sections/GalleryAndReviews';
import { ContactAndLocationSection, Footer } from './sections/ContactAndFooter';
import { getMenuItemById } from './data/menu';
import { CartItem, MenuCategory, MenuItem } from './types';
import { useMotionSystem } from './hooks/useMotionSystem';
import { VerifiedBadge } from './components/VerifiedBadge';
import { HeadingCursorLens } from './components/HeadingCursorLens';

export default function App() {
  useMotionSystem();
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [menuCategoryJump, setMenuCategoryJump] = useState<MenuCategory | 'All' | undefined>(
    undefined
  );

  const openProductById = (id: string) => {
    const product = getMenuItemById(id);
    if (product) {
      setEditingCartItem(null);
      setSelectedProduct(product);
    }
  };

  const handleEditCartItem = (cartItem: CartItem) => {
    const product = getMenuItemById(cartItem.productId);
    if (product) {
      setEditingCartItem(cartItem);
      setSelectedProduct(product);
    }
  };

  const handleJumpToCategory = (cat: MenuCategory) => {
    setMenuCategoryJump(cat);
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-kh-black text-kh-cream">
        <HeadingCursorLens />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-kh-yellow focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-kh-black"
        >
          Skip to main content
        </a>

        <Navbar onOpenAssistant={() => setIsAssistantOpen(true)} />

        <main id="main-content">
          <HeroSection
            onOpenAssistant={() => setIsAssistantOpen(true)}
            onOrderSignature={() => openProductById('kh-obsidian-smash')}
          />
          <SignatureShowcase
            onSelectProduct={(product) => {
              setEditingCartItem(null);
              setSelectedProduct(product);
            }}
          />
          <MenuSection
            externalCategory={menuCategoryJump}
            onSelectProduct={(product) => {
              setEditingCartItem(null);
              setSelectedProduct(product);
            }}
          />
          <OffersSection onJumpToCategory={handleJumpToCategory} />
          <AboutSection />
          <GallerySection />
          <ReviewsSection />
          <ContactAndLocationSection />
        </main>

        <Footer onOpenAssistant={() => setIsAssistantOpen(true)} />

        {/* Floating Chef Junior Concierge Launcher — Official k_H logo + blue tick */}
        <button
          type="button"
          onClick={() => setIsAssistantOpen(true)}
          aria-label="Open Chef Junior assistant"
          className="group fixed bottom-4 right-4 z-30 inline-flex items-center gap-2.5 rounded-full border border-blue-500/40 bg-[#0d111a]/95 py-1.5 pl-1.5 pr-3.5 text-xs font-bold uppercase tracking-wider text-kh-cream shadow-2xl backdrop-blur-md transition-transform motion-reduce:transition-none hover:scale-[1.03] hover:border-blue-400 active:scale-[0.97] sm:bottom-5 sm:right-5 sm:pr-4"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-kh-borderStrong bg-kh-black p-0.5">
            <img
              src="/assets/brand/kh-logo.jpg"
              alt="k_H logo"
              className="h-full w-full rounded-full object-cover"
            />
            <VerifiedBadge className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 border border-[#0d111a]" />
          </span>
          <span className="flex items-center gap-1.5">
            <span className="hidden sm:inline">Chef Junior</span>
            <span className="sm:hidden">Ask k_H</span>
          </span>
        </button>

        {/* Modals & Drawers */}
        <ProductModal
          product={selectedProduct}
          editingCartItem={editingCartItem}
          onClose={() => {
            setSelectedProduct(null);
            setEditingCartItem(null);
          }}
        />

        <CartDrawer onEditItem={handleEditCartItem} />

        <ChefJuniorDrawer
          isOpen={isAssistantOpen}
          onClose={() => setIsAssistantOpen(false)}
          onOpenProduct={openProductById}
        />

        <FlyingCartEffects />
      </div>
    </MotionConfig>
  );
}
