import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { installSiteGuard } from './shared/security/guard';
import './styles/showroom.css';
import './styles/themes.css';
import './styles/industries.css';

// KH Digital concept-site engine (order matters: houses & heroes override base sections)
import './sites/css/base.css';
import './sites/css/sections.css';
import './sites/css/sections2.css';
import './sites/css/hero.css';
import './sites/css/houses.css';
import './sites/css/motion.css';
import './sites/css/cart.css';
import './sites/css/footer.css';

installSiteGuard();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
