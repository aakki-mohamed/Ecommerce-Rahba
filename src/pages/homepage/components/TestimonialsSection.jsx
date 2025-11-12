import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Interior Designer",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1590649880765-91b1956b8276",
    avatarAlt: "Professional headshot of blonde woman in navy blazer smiling warmly at camera in modern office setting",
    rating: 5,
    text: `The Berber carpet I purchased from Rahba is absolutely stunning. Knowing that my purchase directly supports Aicha and her weaving collective in the Atlas Mountains makes it even more special. The quality is exceptional and the story behind it adds so much meaning to my home.`,
    product: "Atlas Mountain Berber Carpet",
    purchaseDate: "3 months ago",
    verified: true
  },
  {
    id: 2,
    name: "James Chen",
    role: "Chef & Restaurant Owner",
    location: "San Francisco, USA",
    avatar: "https://images.unsplash.com/photo-1607845046636-dca2447c0dee",
    avatarAlt: "Professional photo of Asian man with short black hair in white chef coat smiling confidently in restaurant kitchen",
    rating: 5,
    text: `I've been using the ceramic tagines from Safi Pottery Cooperative in my restaurant for six months now. Not only do they create the most authentic Moroccan flavors, but my customers love hearing about the artisans who made them. It's authentic storytelling through food.`,
    product: "Handcrafted Ceramic Tagine Set",
    purchaseDate: "6 months ago",
    verified: true
  },
  {
    id: 3,
    name: "Emma Thompson",
    role: "Sustainable Living Blogger",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1616186692359-e14c5224e4e1",
    avatarAlt: "Casual portrait of brunette woman in earth-tone sweater sitting in natural light with plants in background",
    rating: 5,
    text: `Rahba Cooperative aligns perfectly with my values of ethical consumption and cultural appreciation. The argan oil products I received are pure luxury, and knowing they're produced by women's cooperatives in Essaouira makes every application feel meaningful. This is conscious beauty at its finest.`,
    product: "Pure Argan Oil Beauty Set",
    purchaseDate: "2 months ago",
    verified: true
  },
  {
    id: 4,
    name: "Michael Rodriguez",
    role: "Art Collector",
    location: "Barcelona, Spain",
    avatar: "https://images.unsplash.com/photo-1655731860078-cb7b4fc80980",
    avatarAlt: "Artistic portrait of Hispanic man with beard in dark shirt standing in gallery space with artwork visible in background",
    rating: 5,
    text: `As someone who collects authentic cultural artifacts, I can confidently say that Rahba's products are the real deal. The leather babouches I purchased tell a story of generations of craftsmanship. The quality rivals pieces I've found in the souks of Marrakech.`,
    product: "Traditional Leather Babouches",
    purchaseDate: "4 months ago",
    verified: true
  }];


  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12">

          <div className="inline-flex items-center px-4 py-2 rounded-full bg-warning/10 border border-warning/20 mb-6">
            <Icon name="MessageCircle" size={18} className="text-warning mr-2" />
            <span className="text-sm font-medium text-warning">Customer Stories</span>
          </div>
          <section id="testimonials">  

            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 font-accent">
            What Our
            <span className="text-warning"> Community Says</span>
          </h2>
          </section>

          

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from customers who've experienced the beauty and authenticity of Moroccan craftsmanship through our cooperative partnerships.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl p-8 lg:p-12 warm-shadow">

                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  {/* Customer Info */}
                  <div className="text-center lg:text-left">
                    <div className="relative inline-block mb-4">
                      <Image
                        src={testimonials?.[activeTestimonial]?.avatar}
                        alt={testimonials?.[activeTestimonial]?.avatarAlt}
                        className="w-20 h-20 rounded-full object-cover mx-auto lg:mx-0" />

                      {testimonials?.[activeTestimonial]?.verified &&
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                          <Icon name="Check" size={14} className="text-white" />
                        </div>
                      }
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {testimonials?.[activeTestimonial]?.name}
                    </h3>
                    
                    <p className="text-muted-foreground mb-2">
                      {testimonials?.[activeTestimonial]?.role}
                    </p>
                    
                    <div className="flex items-center justify-center lg:justify-start text-sm text-muted-foreground mb-4">
                      <Icon name="MapPin" size={14} className="mr-1" />
                      {testimonials?.[activeTestimonial]?.location}
                    </div>

                    <div className="flex items-center justify-center lg:justify-start mb-4">
                      {[...Array(testimonials?.[activeTestimonial]?.rating)]?.map((_, i) =>
                      <Icon key={i} name="Star" size={16} className="text-yellow-400 fill-current" />
                      )}
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground mb-1">
                        {testimonials?.[activeTestimonial]?.product}
                      </p>
                      <p>Purchased {testimonials?.[activeTestimonial]?.purchaseDate}</p>
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="lg:col-span-2">
                    <div className="relative">
                      <Icon
                        name="Quote"
                        size={40}
                        className="text-primary/20 absolute -top-4 -left-2" />

                      <blockquote className="text-lg lg:text-xl text-foreground leading-relaxed italic pl-8">
                        "{testimonials?.[activeTestimonial]?.text}"
                      </blockquote>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center mt-8 space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevTestimonial}
                iconName="ChevronLeft"
                className="text-muted-foreground hover:text-foreground"
                aria-label="Previous testimonial" />


              <div className="flex space-x-2">
                {testimonials?.map((_, index) =>
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial ?
                  'bg-primary scale-125' : 'bg-muted hover:bg-muted-foreground/30'}`
                  }
                  aria-label={`Go to testimonial ${index + 1}`} />

                )}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={nextTestimonial}
                iconName="ChevronRight"
                className="text-muted-foreground hover:text-foreground"
                aria-label="Next testimonial" />

            </div>
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

            <div className="text-center p-6 bg-card rounded-xl gentle-shadow">
              <div className="text-2xl font-bold text-foreground mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground mb-2">Average Rating</div>
              <div className="flex justify-center">
                {[...Array(5)]?.map((_, i) =>
                <Icon key={i} name="Star" size={14} className="text-yellow-400 fill-current" />
                )}
              </div>
            </div>

            <div className="text-center p-6 bg-card rounded-xl gentle-shadow">
              <div className="text-2xl font-bold text-foreground mb-2">1,200+</div>
              <div className="text-sm text-muted-foreground mb-2">Verified Reviews</div>
              <div className="flex items-center justify-center">
                <Icon name="Shield" size={16} className="text-success mr-1" />
                <span className="text-xs text-success">Verified Purchases</span>
              </div>
            </div>

            <div className="text-center p-6 bg-card rounded-xl gentle-shadow">
              <div className="text-2xl font-bold text-foreground mb-2">98%</div>
              <div className="text-sm text-muted-foreground mb-2">Satisfaction Rate</div>
              <div className="flex items-center justify-center">
                <Icon name="ThumbsUp" size={16} className="text-primary mr-1" />
                <span className="text-xs text-primary">Would Recommend</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;