import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import FounderStory from './components/FounderStory';
import ImpactMetrics from './components/ImpactMetrics';
import ArtisanProfiles from './components/ArtisanProfiles';
import SustainabilityPractices from './components/SustainabilityPractices';
import TeamSection from './components/TeamSection';
import PartnershipsSection from './components/PartnershipsSection';
import TimelineSection from './components/TimelineSection';
import { Link } from "react-router-dom";


const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Us - Rahba Cooperative | Preserving Moroccan Artisan Heritage</title>
        <meta 
          name="description" 
          content="Learn about Rahba Cooperative's mission to preserve Moroccan artisan traditions while empowering communities through sustainable commerce. Meet our artisans, discover our impact, and explore our commitment to cultural heritage preservation." 
        />
        <meta name="keywords" content="Moroccan artisans, cultural preservation, sustainable commerce, fair trade, traditional crafts, cooperative, heritage" />
        <meta property="og:title" content="About Rahba Cooperative - Preserving Moroccan Artisan Heritage" />
        <meta property="og:description" content="Discover how Rahba bridges traditional Moroccan craftsmanship with global markets while supporting artisan communities and preserving cultural heritage." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about" />
      </Helmet>
      <Header />
      <main className="pt-16">
        <HeroSection />
        <MissionSection />
        <FounderStory />
        <ImpactMetrics />
        <ArtisanProfiles />
        <SustainabilityPractices />
        <TeamSection />
        <TimelineSection />
        <PartnershipsSection />
      </main>
      <footer className="bg-foreground text-background py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* ✅ Columns */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      
      {/* 🟠 Column 1: Brand + Description */}
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 text-primary-foreground"
              fill="currentColor"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold font-accent">Rahba Cooperative</h3>
            <p className="text-sm opacity-80">Preserving Traditions</p>
          </div>
        </div>
        <p className="text-sm opacity-80 leading-relaxed mb-4">
          Connecting authentic Moroccan craftsmanship with conscious consumers worldwide, 
          while supporting artisan communities and preserving cultural heritage.
        </p>
        <p className="text-xs opacity-60">
          Every purchase preserves a tradition.
        </p>
      </div>

      {/* 🟢 Column 2: Our Impact */}
     

      <div>
        <h4 className="font-semibold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm opacity-80">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </li>
        </ul>
      </div>
      
        <div>
                <h4 className="font-semibold mb-4">Our Impact</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li>247 Artisans Supported</li>
                  <li>18 Cooperatives Partnered</li>
                  <li>12,500+ Products Sold</li>
                  <li>95% Sustainable Materials</li>
                </ul>
              </div>

    </div>

    {/* ✅ Footer Bottom */}
    <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
      <p className="text-sm opacity-60">
        © {new Date().getFullYear()} Rahba Cooperative. All rights reserved.
      </p>
      <div className="flex space-x-4 mt-4 md:mt-0">
        <span className="text-xs opacity-60">Fair Trade Certified</span>
        <span className="text-xs opacity-60">Carbon Neutral</span>
        <span className="text-xs opacity-60">Cultural Heritage Partner</span>
      </div>
    </div>
  </div>
</footer>

    </div>
  );
};

export default About;