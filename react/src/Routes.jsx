import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminPanel from './pages/admin-panel';
import UserDashboard from './pages/user-dashboard';
import TripListings from './pages/trip-listings';
import TripDetailsPage from './pages/trip-details';
import UserAuthentication from './pages/user-authentication';
import HomePage from './pages/home-page';

const Routes = () => {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <ScrollToTop />
                <RouterRoutes>
                    {/* Define your route here */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/admin-panel" element={<AdminPanel />} />
                    <Route path="/user-dashboard" element={<UserDashboard />} />
                    <Route path="/trip-listings" element={<TripListings />} />
                    <Route path="/trip-details" element={<TripDetailsPage />} />
                    <Route path="/user-authentication" element={<UserAuthentication />} />
                    <Route path="/home-page" element={<HomePage />} />
                    <Route path="*" element={<NotFound />} />
                </RouterRoutes>
            </ErrorBoundary>
        </BrowserRouter>
    );
};

export default Routes;
