import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from '../components/ScrollToTop';

// Layout
import MainLayout from '../layouts/MainLayout';

// Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import AiAgentAutomation from '../pages/services/AiAgentAutomation';
import WebAppDevelop from '../pages/services/WebAppDevelop';
import SocialMediaMarketing from '../pages/services/SocialMediaMarketing';
import UiUxDesign from '../pages/services/UiUxDesign';
import Seo from '../pages/services/Seo';
import PrivacyPolicy from '../pages/legal/PrivacyPolicy';
import TermsConds from '../pages/legal/TermsConds';
import RefundPolicy from '../pages/legal/RefundPolicy';

const AppRouter = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        <Route
          path="/about"
          element={
            <MainLayout>
              <About />
            </MainLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <MainLayout>
              <Contact />
            </MainLayout>
          }
        />
        <Route
          path="/ai-agent-automation"
          element={
            <MainLayout>
              <AiAgentAutomation />
            </MainLayout>
          }
        />
        <Route
          path="/web-app-development"
          element={
            <MainLayout>
              <WebAppDevelop />
            </MainLayout>
          }
        />
        <Route
          path="/social-media-marketing"
          element={
            <MainLayout>
              <SocialMediaMarketing />
            </MainLayout>
          }
        />
        <Route
          path="/ui-ux-design"
          element={
            <MainLayout>
              <UiUxDesign />
            </MainLayout>
          }
        /> 
        <Route
          path="/seo"
          element={
            <MainLayout>
              <Seo />
            </MainLayout>
          }
        /> 
        <Route
          path="/privacy-policy"
          element={
            <MainLayout>
              <PrivacyPolicy />
            </MainLayout>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <MainLayout>
              <TermsConds />
            </MainLayout>
          }
        />  
        <Route
          path="/refunds-policy"
          element={
            <MainLayout>
              <RefundPolicy />
            </MainLayout>
          }
        />      
        {/* 404 Route */}
        <Route
          path="*"
          element={
            <MainLayout>
              <div className="text-center text-3xl mt-20">
                404 - Page Not Found
              </div>
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
};

export default AppRouter;
