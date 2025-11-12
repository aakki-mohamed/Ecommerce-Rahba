import React from "react";
import { HashRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Contact from './pages/contact';
import ProductsPage from './pages/products';
import About from './pages/about';
import Homepage from './pages/homepage';
import FavoritesPage from './pages/favorites'; 
import CartPage from './pages/cart'; 

const Routes = () => {
  return (
    <HashRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your routes here */}
          <Route path="/" element={<Homepage />} />
          <Route path="/homepage" element={<Homepage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cart" element={<CartPage />} />

          {/* Catch-All Route */}
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
        
      </ErrorBoundary>
    </HashRouter>
  );
};

export default Routes;
