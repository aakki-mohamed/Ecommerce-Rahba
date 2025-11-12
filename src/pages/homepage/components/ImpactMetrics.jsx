import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ImpactMetrics = () => {
  const metrics = [
    {
      id: 1,
      number: "2,847",
      label: "Artisan Families Supported",
      description: "Direct economic impact on rural communities",
      icon: "Home",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 2,
      number: "$1.2M",
      label: "Fair Trade Revenue Generated",
      description: "Ensuring artisans receive fair compensation",
      icon: "DollarSign",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      id: 3,
      number: "15",
      label: "Traditional Crafts Preserved",
      description: "Ancient techniques kept alive for future generations",
      icon: "Award",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 4,
      number: "89%",
      label: "Women Artisan Leadership",
      description: "Empowering women through economic opportunities",
      icon: "Users",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      id: 5,
      number: "156",
      label: "Cooperatives Partnered",
      description: "Building sustainable community networks",
      icon: "Building",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      id: 6,
      number: "25+",
      label: "Years of Cultural Heritage",
      description: "Preserving Morocco\'s artisan traditions",
      icon: "Clock",
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "UNESCO Partnership",
      description: "Official recognition for cultural preservation efforts",
      icon: "Trophy"
    },
    {
      id: 2,
      title: "Fair Trade Certified",
      description: "Ensuring ethical sourcing and fair compensation",
      icon: "Shield"
    },
    {
      id: 3,
      title: "Carbon Neutral Shipping",
      description: "Sustainable logistics for environmental responsibility",
      icon: "Leaf"
    },
    {
      id: 4,
      title: "Community Investment",
      description: "10% of profits reinvested in artisan communities",
      icon: "Heart"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl p-8 lg:p-12 warm-shadow"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 font-accent">
              Recognition & Certifications
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our commitment to ethical practices and cultural preservation has earned recognition from leading organizations worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements?.map((achievement, index) => (
              <motion.div
                key={achievement?.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-4 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name={achievement?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {achievement?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {achievement?.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ImpactMetrics;