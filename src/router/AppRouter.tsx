import React, { useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import HeaderNav from '../components/HeaderNav';
import CommerceRescuePage from '../pages/varahi/CommerceRescuePage';
import ProductsPage from '../pages/varahi/ProductsPage';
import PracticePage from '../pages/varahi/PracticePage';
import SolutionsPage from '../pages/varahi/SolutionsPage';
import Footer from '../components/Footer';
import SmoothScroll from '../components/SmoothScroll';
import AutoReveal from '../components/AutoReveal';
import '../styles/motion.css';
import { getLenis } from '../lib/motion';
import {
  AboutVisionPage,
  ArticlePage,
  EngagePage,
  HomeVisionPage,
  HowWeWorkPage,
  NotFoundVisionPage,
  ProofPage,
  WhatWeDoPage,
} from '../pages/varahi/VisionPages';

const ScrollManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const lenis = getLenis();
      if (location.hash) {
        const target = document.querySelector<HTMLElement>(location.hash);
        if (target) {
          if (lenis) lenis.scrollTo(target, { offset: -96 });
          else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return null;
};

const RoutedApp: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add('vn-body');
    return () => document.body.classList.remove('vn-body');
  }, []);

  return (
    <div className="vn-site">
      <SmoothScroll />
      <AutoReveal />
      <ScrollManager />
      <HeaderNav />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          {/* Cinematic cut: the old page fades to night, the new one fades up
              out of soft focus. Under reduced motion MotionConfig drops the
              blur and movement and keeps a plain fade. */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 1.012 }}
            animate={{
              opacity: 1,
              filter: 'blur(0px)',
              scale: 1,
              transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              filter: 'blur(6px)',
              transition: { duration: 0.55, ease: [0.4, 0, 1, 1] },
            }}
            onAnimationComplete={(def) => {
              // a lingering filter/transform would break position: sticky and
              // fixed descendants, so clear them once the page has landed
              if (def === 'animate' || (typeof def === 'object' && def && 'opacity' in def)) {
                const el = document.querySelector<HTMLElement>('.vn-site > main > div');
                if (el) {
                  el.style.filter = 'none';
                  el.style.transform = 'none';
                }
              }
            }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomeVisionPage />} />
              {/* ── The three practices ──────────────────────────────────
                  These replace Service + Commerce at the top level. Promoting
                  two offerings made a practice covering S/4HANA, CX, Commerce,
                  BTP, Joule and agentic AI look like it did two things.
                  /sap, /ai and /cx existed but were buried, and those three
                  labels were too abstract to promote anyway. */}
              <Route path="/sap-practice" element={<PracticePage practiceKey="sap-practice" />} />
              <Route path="/sap-ai" element={<PracticePage practiceKey="sap-ai" />} />
              <Route path="/agentic-ai" element={<PracticePage practiceKey="agentic-ai" />} />

              {/* The old capability URLs fold into the practice that absorbed
                  them. /service is the big one — it was a nav item, so it will
                  have inbound links. */}
              <Route path="/sap" element={<Navigate to="/sap-practice" replace />} />
              <Route path="/cx" element={<Navigate to="/sap-practice" replace />} />
              <Route path="/service" element={<Navigate to="/sap-practice" replace />} />
              <Route path="/ai" element={<Navigate to="/sap-ai" replace />} />
              <Route path="/agentic" element={<Navigate to="/agentic-ai" replace />} />

              <Route path="/practice" element={<WhatWeDoPage />} />
              <Route path="/what-we-do" element={<Navigate to="/practice" replace />} />
              <Route path="/products" element={<ProductsPage />} />

              {/* Commerce Rescue — deadline-driven, so it gets a searchable URL
                  of its own rather than living under /practice. */}
              <Route path="/sap-commerce-upgrade" element={<CommerceRescuePage />} />
              <Route path="/commerce-rescue" element={<Navigate to="/sap-commerce-upgrade" replace />} />
              <Route path="/ccv2" element={<Navigate to="/sap-commerce-upgrade" replace />} />
              <Route path="/approach" element={<HowWeWorkPage />} />
              <Route path="/how-we-work" element={<Navigate to="/approach" replace />} />

              <Route path="/our-thinking" element={<ProofPage />} />
              <Route path="/our-thinking/work/:slug" element={<ArticlePage kind="work" />} />
              <Route path="/our-thinking/insights/:slug" element={<ArticlePage kind="insights" />} />
              <Route path="/proof" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/out-thinking" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/perspectives" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/case-studies" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/resources" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/resources/case-studies" element={<Navigate to="/our-thinking" replace />} />
              <Route path="/resources/blog" element={<Navigate to="/our-thinking" replace />} />

              <Route path="/about" element={<AboutVisionPage />} />
              <Route path="/leadership" element={<Navigate to="/about" replace />} />
              <Route path="/careers" element={<Navigate to="/about" replace />} />
              <Route path="/investor-relations" element={<Navigate to="/about" replace />} />

              <Route path="/engage" element={<EngagePage />} />
              <Route path="/connect-with-us" element={<Navigate to="/engage" replace />} />
              <Route path="/contact" element={<Navigate to="/engage" replace />} />
              <Route path="/contact/*" element={<Navigate to="/engage" replace />} />

              <Route path="/services" element={<Navigate to="/practice" replace />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/services/sap-solutions" element={<Navigate to="/sap" replace />} />
              <Route path="/services/upgrade-sap" element={<Navigate to="/sap" replace />} />
              <Route path="/solutions/s4hana" element={<Navigate to="/sap" replace />} />
              <Route path="/solutions/fsm" element={<Navigate to="/sap" replace />} />
              <Route path="/solutions/btp-cpi" element={<Navigate to="/sap" replace />} />
              <Route path="/industries/*" element={<Navigate to="/sap" replace />} />
              <Route path="/services/ai-orchestration" element={<Navigate to="/ai" replace />} />
              <Route path="/services/joule-enablement" element={<Navigate to="/ai" replace />} />
              <Route path="/services/enterprise-cx" element={<Navigate to="/cx" replace />} />

              <Route path="*" element={<NotFoundVisionPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

const AppRouter: React.FC = () => (
  <Router>
    <MotionConfig reducedMotion="user">
      <RoutedApp />
    </MotionConfig>
  </Router>
);

export default AppRouter;
