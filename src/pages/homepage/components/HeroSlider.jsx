import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from "react-router-dom";



const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1606681246594-372e9e133ac1",
    alt: "Moroccan artisan woman in traditional colorful dress weaving intricate patterns on wooden loom in sunlit workshop",
    title: "Preserving Ancient Traditions",
    subtitle: "Meet Fatima, master weaver from the Atlas Mountains",
    description: "Every thread tells a story of heritage passed down through generations. Support artisans who keep Morocco's cultural legacy alive.",
    cta: "Discover Her Crafts",
    badge: "Featured Artisan"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1725280894667-36d20cc689fe",
    alt: "Collection of handcrafted Moroccan pottery bowls in earth tones displayed on rustic wooden table with natural lighting",
    title: "Authentic Moroccan Craftsmanship",
    subtitle: "Handcrafted pottery from Safi cooperatives",
    description: "Each piece is shaped by skilled hands using techniques unchanged for centuries. Own a piece of Morocco\'s artistic soul.",
    cta: "Shop Collection",
    badge: "New Arrivals"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1720458606131-e99549a74baa",
    alt: "Vibrant display of traditional Moroccan textiles and carpets in rich reds and golds hanging in traditional souk marketplace",
    title: "Supporting Communities",
    subtitle: "Empowering 150+ cooperatives across Morocco",
    description: "Your purchase directly supports artisan families and preserves traditional crafts for future generations.",
    cta: "Learn Our Impact",
    badge: "Community Impact"
  }];


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides?.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides?.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides?.length) % slides?.length);
  };

  return (
    <div className="relative w-full h-[600px] lg:h-[700px] overflow-hidden cultural-pattern">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0">

          <Image
            src={slides?.[currentSlide]?.image}
            alt={slides?.[currentSlide]?.alt}
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>
      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white">

                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-4">
                  <Icon name="Star" size={16} className="text-primary mr-2" />
                  <span className="text-sm font-medium text-primary">
                    {slides?.[currentSlide]?.badge}
                  </span>
                </div>

                <h1 className="text-4xl lg:text-6xl font-bold mb-4 font-accent leading-tight">
                  {slides?.[currentSlide]?.title}
                </h1>

                <h2 className="text-xl lg:text-2xl font-medium mb-6 text-amber-100">
                  {slides?.[currentSlide]?.subtitle}
                </h2>

                <p className="text-lg lg:text-xl mb-8 text-gray-200 leading-relaxed max-w-xl">
                  {slides?.[currentSlide]?.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">

                <Link to="/products">
                  <Button
                    size="lg"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3"
                  >
                    Discover Her Crafts
                  </Button>
                </Link>

                  <Link to="/about#founder">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3"
                  >
                    Watch Stories
                  </Button>
                </Link>
                
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* Navigation Controls */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          aria-label="Previous slide">

          <Icon name="ChevronLeft" size={20} />
        </button>

        <div className="flex space-x-2">
          {slides?.map((_, index) =>
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
            index === currentSlide ?
            'bg-primary scale-125' : 'bg-white/40 hover:bg-white/60'}`
            }
            aria-label={`Go to slide ${index + 1}`} />

          )}
        </div>

        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          aria-label="Next slide">

          <Icon name="ChevronRight" size={20} />
        </button>
      </div>
      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20">
        <motion.div
          className="h-full bg-primary"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
          key={currentSlide} />

      </div>
    </div>);

};

export default HeroSlider;