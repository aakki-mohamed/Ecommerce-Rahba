import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ImpactMetrics = () => {
  const metrics = [
    {
      icon: "Users",
      number: "247",
      label: "Artisans Supported",
      description: "Skilled craftspeople earning sustainable income"
    },
    {
      icon: "Building",
      number: "18",
      label: "Cooperatives Partnered",
      description: "Local communities empowered across Morocco"
    },
    {
      icon: "Package",
      number: "12,500+",
      label: "Products Sold",
      description: "Authentic items delivered worldwide"
    },
    {
      icon: "DollarSign",
      number: "$890K",
      label: "Revenue Generated",
      description: "Direct income to artisan communities"
    },
    {
      icon: "Leaf",
      number: "95%",
      label: "Sustainable Materials",
      description: "Eco-friendly and locally sourced"
    },
    {
      icon: "Award",
      number: "8",
      label: "Cultural Awards",
      description: "Recognition for heritage preservation"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <section id="impact"> 
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
            Our Impact in Numbers
          </h2>
             </section>

          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transparent metrics showing how every purchase contributes to preserving traditions and supporting communities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics?.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-lg warm-shadow hover:shadow-lg transition-shadow duration-300 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={metric?.icon} size={32} className="text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">
                  {metric?.number}
                </h3>
                <p className="text-lg font-semibold text-foreground">
                  {metric?.label}
                </p>
                <p className="text-sm text-muted-foreground">
                  {metric?.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-primary/5 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Every Purchase Makes a Difference
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              When you buy from Rahba, you're not just purchasing a product – you're investing in cultural preservation, 
              supporting artisan families, and contributing to sustainable economic development in Morocco.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactMetrics;