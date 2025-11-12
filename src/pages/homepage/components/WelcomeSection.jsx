import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from "react-router-dom";

const WelcomeSection = () => {
  const stats = [
  {
    id: 1,
    number: "150+",
    label: "Artisan Cooperatives",
    icon: "Users"
  },
  {
    id: 2,
    number: "2,500+",
    label: "Skilled Artisans",
    icon: "Heart"
  },
  {
    id: 3,
    number: "15",
    label: "Traditional Crafts",
    icon: "Award"
  },
  {
    id: 4,
    number: "25+",
    label: "Years of Heritage",
    icon: "Clock"
  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}>

            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Icon name="Sparkles" size={18} className="text-primary mr-2" />
              <span className="text-sm font-medium text-primary">Welcome to Rahba</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 font-accent leading-tight">
              Where Tradition Meets
              <span className="text-primary"> Conscious Commerce</span>
            </h2>

            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
              Rahba Cooperative bridges the gap between Morocco's ancient artisan traditions and modern conscious consumers. Every purchase preserves a craft, supports a family, and keeps cultural heritage alive for future generations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <div className="flex gap-4 justify-center mt-6">
              {/* زر View Products */}
              <Link to="/products">
                <Button
                  variant="default"
                  size="lg"
                  iconName="ShoppingBag"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90"
                >
                  View Products
                </Button>
              </Link>

              {/* زر Watch Our Story */}
              <Link to="/about#founder">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Play"
                  iconPosition="left"
                  className="border-primary text-primary hover:bg-primary hover:text-white"
                >
                  Watch Our Story
                </Button>
              </Link>
            </div>

            </div>
          </motion.div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl p-8 lg:p-12 warm-shadow mb-16">

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 font-accent">
                Our Mission: Preserving Heritage Through Commerce
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-start">
                  <Icon name="Check" size={20} className="text-success mr-3 mt-1 flex-shrink-0" />
                  <span>Empower Moroccan artisan cooperatives with direct market access and fair compensation</span>
                </p>
                <p className="flex items-start">
                  <Icon name="Check" size={20} className="text-success mr-3 mt-1 flex-shrink-0" />
                  <span>Preserve traditional craftsmanship techniques passed down through generations</span>
                </p>
                <p className="flex items-start">
                  <Icon name="Check" size={20} className="text-success mr-3 mt-1 flex-shrink-0" />
                  <span>Connect conscious consumers with authentic, ethically-sourced Moroccan products</span>
                </p>
                <p className="flex items-start">
                  <Icon name="Check" size={20} className="text-success mr-3 mt-1 flex-shrink-0" />
                  <span>Build sustainable economic opportunities in rural Moroccan communities</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1607019327082-6c7899d8a66d"
                  alt="Elderly Moroccan craftsman with white beard in traditional white robe carefully painting intricate blue patterns on ceramic pottery in workshop"
                  className="w-full h-full object-cover" />

              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 rounded-xl">
                <Icon name="Heart" size={24} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Impact Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          {stats?.map((stat, index) =>
          <motion.div
            key={stat?.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center p-6 bg-card rounded-xl gentle-shadow artisan-hover">

              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-primary" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                {stat?.number}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat?.label}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

};

export default WelcomeSection;