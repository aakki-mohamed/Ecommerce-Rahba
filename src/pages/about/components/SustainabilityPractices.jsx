import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SustainabilityPractices = () => {
  const practices = [
    {
      icon: "Leaf",
      title: "Eco-Friendly Materials",
      description: "95% of our products use locally sourced, sustainable materials including organic cotton, natural dyes, and recycled metals.",
      metrics: "95% sustainable materials"
    },
    {
      icon: "Recycle",
      title: "Zero Waste Production",
      description: "Our cooperatives implement circular economy principles, ensuring minimal waste through material reuse and recycling programs.",
      metrics: "90% waste reduction"
    },
    {
      icon: "Truck",
      title: "Carbon-Neutral Shipping",
      description: "We offset 100% of shipping emissions through verified carbon credit programs and partner with eco-conscious logistics providers.",
      metrics: "100% carbon offset"
    },
    {
      icon: "Droplets",
      title: "Water Conservation",
      description: "Traditional dyeing and pottery techniques are adapted to minimize water usage while maintaining authentic quality standards.",
      metrics: "40% water savings"
    },
    {
      icon: "TreePine",
      title: "Reforestation Support",
      description: "For every 10 products sold, we plant one tree in Morocco's Atlas Mountains through our partnership with local environmental groups.",
      metrics: "1,250 trees planted"
    },
    {
      icon: "Users",
      title: "Community Education",
      description: "We provide sustainability training to artisan cooperatives, helping them adopt environmentally friendly practices.",
      metrics: "18 cooperatives trained"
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
          <section id="sustainability"> 
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
            Sustainability Practices
          </h2>
             </section>

          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our commitment to environmental responsibility ensures that traditional craftsmanship contributes to a sustainable future
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices?.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-lg warm-shadow hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors duration-300">
                  <Icon name={practice?.icon} size={24} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {practice?.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {practice?.description}
                  </p>
                  <div className="bg-secondary/5 px-3 py-1 rounded-full inline-block">
                    <span className="text-secondary text-xs font-medium">
                      {practice?.metrics}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-secondary/5 rounded-lg p-8 text-center">
            <Icon name="Award" size={48} className="text-secondary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Certified Sustainable Partner
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Rahba is certified by the Global Sustainable Commerce Initiative and the Moroccan Ministry of Environment 
              for our commitment to sustainable artisan commerce and cultural preservation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-card px-4 py-2 rounded-lg">
                <span className="text-sm font-medium text-foreground">Fair Trade Certified</span>
              </div>
              <div className="bg-card px-4 py-2 rounded-lg">
                <span className="text-sm font-medium text-foreground">Carbon Neutral Business</span>
              </div>
              <div className="bg-card px-4 py-2 rounded-lg">
                <span className="text-sm font-medium text-foreground">Cultural Heritage Partner</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilityPractices;