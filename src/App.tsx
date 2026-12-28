import React, { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { ShowroomNavbar } from './showroom/components/ShowroomNavbar';
import { ShowroomFooter } from './showroom/components/ShowroomFooter';
import { HomePage } from './showroom/pages/HomePage';
import { CategoriesPage } from './showroom/pages/CategoriesPage';
import { AboutPage } from './showroom/pages/AboutPage';
import { ContactPage } from './showroom/pages/ContactPage';
import { NotFoundPage } from './showroom/pages/UpcomingAndNotFound';
import {
  RestaurantRouteSkeleton,
  ShowroomHomeSkeleton,
} from './shared/skeletons/ShowroomSkeletons';
import { useBrandTheme } from './shared/theme/useBrandTheme';

// 14 isolated legacy industry experiences (k_H Restaurant is mounted separately)
const RestaurantIndustry = lazy(() => import('./industries/restaurant/index'));
const ClothingIndustry = lazy(() => import('./industries/clothing/index'));
const JewelleryIndustry = lazy(() => import('./industries/jewellery/index'));
const SalonIndustry = lazy(() => import('./industries/salon/index'));
const PerfumeIndustry = lazy(() => import('./industries/perfume/index'));
const GymIndustry = lazy(() => import('./industries/gym/index'));
const RealEstateIndustry = lazy(() => import('./industries/real-estate/index'));
const ArchitectureIndustry = lazy(() => import('./industries/architecture/index'));
const ClinicIndustry = lazy(() => import('./industries/clinic/index'));
const EducationIndustry = lazy(() => import('./industries/education/index'));
const HotelIndustry = lazy(() => import('./industries/hotel/index'));
const TravelIndustry = lazy(() => import('./industries/travel/index'));
const AutomobileIndustry = lazy(() => import('./industries/automobile/index'));
const EventsIndustry = lazy(() => import('./industries/events/index'));
const AgencyIndustry = lazy(() => import('./industries/agency/index'));

// KH Digital concept engine — 64 new 2D concept websites + Qila flagship + collection chooser
const SelectionPage = lazy(() =>
  import('./showroom/pages/SelectionPage').then((m) => ({ default: m.SelectionPage }))
);
const ConceptSitePage = lazy(() => import('./sites/SitePage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function ShowroomShell() {
  const { preference, resolved, setPreference } = useBrandTheme('showroom', 'light');
  return (
    <div data-showroom-theme={resolved} className="sr-app flex min-h-screen flex-col">
      <ShowroomNavbar
        themePreference={preference}
        resolvedTheme={resolved}
        onThemeChange={setPreference}
      />
      <main className="flex-1">
        <Outlet />
      </main>
      <ShowroomFooter />
    </div>
  );
}

const LAZY_INDUSTRIES = [
  { path: '/clothing/*', Component: ClothingIndustry },
  { path: '/jewellery/*', Component: JewelleryIndustry },
  { path: '/salon/*', Component: SalonIndustry },
  { path: '/perfume/*', Component: PerfumeIndustry },
  { path: '/gym/*', Component: GymIndustry },
  { path: '/real-estate/*', Component: RealEstateIndustry },
  { path: '/architecture/*', Component: ArchitectureIndustry },
  { path: '/clinic/*', Component: ClinicIndustry },
  { path: '/education/*', Component: EducationIndustry },
  { path: '/hotel/*', Component: HotelIndustry },
  { path: '/travel/*', Component: TravelIndustry },
  { path: '/automobile/*', Component: AutomobileIndustry },
  { path: '/events/*', Component: EventsIndustry },
  { path: '/agency/*', Component: AgencyIndustry },
];

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Central KH Digital Showroom */}
        <Route element={<ShowroomShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route
            path="/collections/:categoryId"
            element={
              <Suspense fallback={<div className="kc-loading">Loading directions…</div>}>
                <SelectionPage />
              </Suspense>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Concept websites — /site/:slug (64 new 2D sites + the engine-built Qila Industries flagship) */}
        <Route
          path="/site/:slug"
          element={
            <Suspense fallback={<div className="kc-loading">Opening website…</div>}>
              <ConceptSitePage />
            </Suspense>
          }
        />

        {/* Category 16: legacy-style path opens the Qila Industries flagship */}
        <Route path="/industrial/*" element={<Navigate to="/site/qila-industries" replace />} />

        {/* Category 01: Isolated Existing k_H Restaurant Experience */}
        <Route
          path="/restaurant/*"
          element={
            <Suspense fallback={<RestaurantRouteSkeleton />}>
              <RestaurantIndustry />
            </Suspense>
          }
        />

        {/* Categories 02–15: Independently Lazy-Loaded Industry Websites */}
        {LAZY_INDUSTRIES.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<ShowroomHomeSkeleton />}>
                <Component />
              </Suspense>
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}
