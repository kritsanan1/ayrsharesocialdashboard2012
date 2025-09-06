import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Authentication from './pages/authentication';
import PostCreationWithNotifications from './pages/post-creation';
import AccountManagement from './pages/account-management';
import DashboardWithNotifications from './pages/dashboard';
import ContentScheduler from './pages/content-scheduler';
import MediaLibrary from './pages/media-library';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AccountManagement />} />
        <Route path="/authentication" element={<Authentication />} />
        <Route path="/post-creation" element={<PostCreationWithNotifications />} />
        <Route path="/account-management" element={<AccountManagement />} />
        <Route path="/dashboard" element={<DashboardWithNotifications />} />
        <Route path="/content-scheduler" element={<ContentScheduler />} />
        <Route path="/media-library" element={<MediaLibrary />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
