import React from 'react';
import { motion } from 'framer-motion';


const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-card to-muted">
      <div className="absolute inset-0 cultural-pattern opacity-30"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground font-accent">
            Who We Are
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Preserving Morocco's rich artisan heritage while empowering communities through sustainable commerce
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <div className="flex items-center space-x-2 text-primary">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="font-medium">Authentic Craftsmanship</span>
            </div>
            <div className="flex items-center space-x-2 text-secondary">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="font-medium">Community Impact</span>
            </div>
            <div className="flex items-center space-x-2 text-accent">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="font-medium">Cultural Preservation</span>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;