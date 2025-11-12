import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSlider from './components/HeroSlider';
import WelcomeSection from './components/WelcomeSection';
import FeaturedProducts from './components/FeaturedProducts';
import CooperativeSpotlight from './components/CooperativeSpotlight';
import ImpactMetrics from './components/ImpactMetrics';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>Rahba Cooperative - Authentic Moroccan Crafts | Preserving Traditions</title>
        <meta 
          name="description" 
          content="Discover authentic Moroccan crafts from artisan cooperatives. Support traditional craftsmanship while empowering communities. Fair trade, ethically sourced products with cultural heritage." 
        />
        <meta name="keywords" content="Moroccan crafts, artisan cooperative, fair trade, traditional craftsmanship, Berber carpets, ceramic tagines, argan oil, authentic Morocco" />
        <meta property="og:title" content="Rahba Cooperative - Authentic Moroccan Crafts" />
        <meta property="og:description" content="Connect with authentic Moroccan craftsmanship. Every purchase preserves tradition and empowers artisan communities." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rahbacooperative.com" />
        <link rel="canonical" href="https://rahbacooperative.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSlider />
          <WelcomeSection />
          <FeaturedProducts />
          <CooperativeSpotlight />
          <ImpactMetrics />
          <TestimonialsSection />
          <NewsletterSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;