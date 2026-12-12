import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// ── EAGER: Main & Home (critical path)
import Home from '../pages/Home/Home';

// ── LAZY: All other pages (loaded on demand)
const About           = lazy(() => import('../pages/About/About'));
const Services        = lazy(() => import('../pages/Services/Services'));
const TurnkeyProjects = lazy(() => import('../pages/TurnkeyProjects/TurnkeyProjects'));
const Interior        = lazy(() => import('../pages/Interior/Interior'));
const Decorative      = lazy(() => import('../pages/Decorative/Decorative'));
const Contact         = lazy(() => import('../pages/Contact/Contact'));
const NotFound        = lazy(() => import('../pages/NotFound/NotFound'));
const FAQ             = lazy(() => import('../pages/FAQ/FAQ'));
const Privacy         = lazy(() => import('../pages/Privacy/Privacy'));
const Terms           = lazy(() => import('../pages/Terms/Terms'));

// Category Pages
const Laminate           = lazy(() => import('../pages/categories/Laminate'));
const Louvers            = lazy(() => import('../pages/categories/Louvers'));
const DecorativeCategory = lazy(() => import('../pages/categories/DecorativeCategory'));
const PlywoodCategory    = lazy(() => import('../pages/categories/PlywoodCategory'));
const Hardware           = lazy(() => import('../pages/categories/Hardware'));

// Interior Product Pages
const AanganPlywood       = lazy(() => import('../pages/products/AanganPlywood'));
const AanganPlainLaminate = lazy(() => import('../pages/products/AanganPlainLaminate'));
const AanganMoccoLaminate = lazy(() => import('../pages/products/AanganMoccoLaminate'));
const AanganAcrylic       = lazy(() => import('../pages/products/AanganAcrylic'));
const Veneer              = lazy(() => import('../pages/products/Veneer'));
const PUWallPanel         = lazy(() => import('../pages/products/PUWallPanel'));
const MouldingPatti       = lazy(() => import('../pages/products/MouldingPatti'));
const FalseCeiling        = lazy(() => import('../pages/products/FalseCeiling'));

// Decorative Product Pages
const Plants          = lazy(() => import('../pages/products/Plants'));
const AanganDecorative = lazy(() => import('../pages/products/AanganDecorative'));
const MandalaArt      = lazy(() => import('../pages/products/MandalaArt'));
const WallArt         = lazy(() => import('../pages/products/WallArt'));
const Clocks          = lazy(() => import('../pages/products/Clocks'));
const Artifacts       = lazy(() => import('../pages/products/Artifacts'));
const DesignerMirrors = lazy(() => import('../pages/products/DesignerMirrors'));
const DesignerLights  = lazy(() => import('../pages/products/DesignerLights'));
const DesignerSofas   = lazy(() => import('../pages/products/DesignerSofas'));
const Curtains        = lazy(() => import('../pages/products/Curtains'));
const DesignerChairs  = lazy(() => import('../pages/products/DesignerChairs'));
const DiningTables    = lazy(() => import('../pages/products/DiningTables'));
const CenterTables    = lazy(() => import('../pages/products/CenterTables'));

// Minimal page loading fallback
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      background: 'var(--color-bg-primary)',
    }}>
      <div className="spinner" />
    </div>
  );
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── MAIN PAGES ── */}
        <Route path="/"                 element={<Home />} />
        <Route path="/about"            element={<About />} />
        <Route path="/about-us"         element={<Navigate to="/about" replace />} />
        <Route path="/services"         element={<Services />} />
        <Route path="/services-detail"  element={<Navigate to="/services" replace />} />
        <Route path="/turnkey-projects" element={<TurnkeyProjects />} />
        <Route path="/contact"          element={<Contact />} />
        <Route path="/contact-us"       element={<Navigate to="/contact" replace />} />

        {/* ── CATEGORY PAGES ── */}
        <Route path="/interior"      element={<Interior />} />
        <Route path="/decorative"    element={<Decorative />} />

        {/* ── CONTENT PAGES ── */}
        <Route path="/faq"              element={<FAQ />} />
        <Route path="/privacy-policy"   element={<Privacy />} />
        <Route path="/terms-conditions" element={<Terms />} />

        {/* ── NESTED CATEGORY PAGES ── */}
        <Route path="/categories/laminate"    element={<Laminate />} />
        <Route path="/categories/louvers"     element={<Louvers />} />
        <Route path="/categories/decorative"  element={<DecorativeCategory />} />
        <Route path="/categories/plywood"     element={<PlywoodCategory />} />
        <Route path="/categories/hardware"    element={<Hardware />} />

        {/* ── INTERIOR PRODUCT PAGES ── */}
        <Route path="/interior/aangan-plywood"        element={<AanganPlywood />} />
        <Route path="/interior/aangan-plain-laminate" element={<AanganPlainLaminate />} />
        <Route path="/interior/aangan-mocco-laminate" element={<AanganMoccoLaminate />} />
        <Route path="/interior/aangan-acrylic"        element={<AanganAcrylic />} />
        <Route path="/interior/veneer"                element={<Veneer />} />
        <Route path="/interior/pu-wall-panel"         element={<PUWallPanel />} />
        <Route path="/interior/moulding-patti"        element={<MouldingPatti />} />
        <Route path="/interior/false-ceiling"         element={<FalseCeiling />} />

        {/* ── DECORATIVE PRODUCT PAGES ── */}
        <Route path="/decorative/plants"            element={<Plants />} />
        <Route path="/decorative/aangan-decorative" element={<AanganDecorative />} />
        <Route path="/decorative/mandala-art"       element={<MandalaArt />} />
        <Route path="/decorative/wall-art"          element={<WallArt />} />
        <Route path="/decorative/clocks"            element={<Clocks />} />
        <Route path="/decorative/artifacts"         element={<Artifacts />} />
        <Route path="/decorative/designer-mirrors"  element={<DesignerMirrors />} />
        <Route path="/decorative/designer-lights"   element={<DesignerLights />} />
        <Route path="/decorative/designer-sofas"    element={<DesignerSofas />} />
        <Route path="/decorative/curtains"          element={<Curtains />} />
        <Route path="/decorative/designer-chairs"   element={<DesignerChairs />} />
        <Route path="/decorative/dining-tables"     element={<DiningTables />} />
        <Route path="/decorative/center-tables"     element={<CenterTables />} />

        {/* ── LEGACY ROUTE REDIRECTS ── */}
        <Route path="/aangan-plywood"        element={<Navigate to="/interior/aangan-plywood" replace />} />
        <Route path="/aangan-plain-laminate" element={<Navigate to="/interior/aangan-plain-laminate" replace />} />
        <Route path="/aangan-mocco-laminate" element={<Navigate to="/interior/aangan-mocco-laminate" replace />} />
        <Route path="/aangan-acrylic"        element={<Navigate to="/interior/aangan-acrylic" replace />} />
        <Route path="/veneer"                element={<Navigate to="/interior/veneer" replace />} />
        <Route path="/pu-wall-panel"         element={<Navigate to="/interior/pu-wall-panel" replace />} />
        <Route path="/moulding-patti"        element={<Navigate to="/interior/moulding-patti" replace />} />
        <Route path="/false-ceiling"         element={<Navigate to="/interior/false-ceiling" replace />} />
        <Route path="/plants"                element={<Navigate to="/decorative/plants" replace />} />
        <Route path="/aangan-decorative"     element={<Navigate to="/decorative/aangan-decorative" replace />} />
        <Route path="/mandala-art"           element={<Navigate to="/decorative/mandala-art" replace />} />
        <Route path="/wall-art"              element={<Navigate to="/decorative/wall-art" replace />} />
        <Route path="/clocks"                element={<Navigate to="/decorative/clocks" replace />} />
        <Route path="/artifacts"             element={<Navigate to="/decorative/artifacts" replace />} />
        <Route path="/designer-mirrors"      element={<Navigate to="/decorative/designer-mirrors" replace />} />
        <Route path="/designer-lights"       element={<Navigate to="/decorative/designer-lights" replace />} />
        <Route path="/designer-sofas"        element={<Navigate to="/decorative/designer-sofas" replace />} />
        <Route path="/curtains"              element={<Navigate to="/decorative/curtains" replace />} />
        <Route path="/designer-chairs"       element={<Navigate to="/decorative/designer-chairs" replace />} />
        <Route path="/dining-tables"         element={<Navigate to="/decorative/dining-tables" replace />} />
        <Route path="/center-tables"         element={<Navigate to="/decorative/center-tables" replace />} />
        <Route path="/laminate"              element={<Navigate to="/categories/laminate" replace />} />
        <Route path="/louvers"               element={<Navigate to="/categories/louvers" replace />} />
        <Route path="/plywood"               element={<Navigate to="/categories/plywood" replace />} />
        <Route path="/hardware"              element={<Navigate to="/categories/hardware" replace />} />

        {/* ── 404 ── */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
