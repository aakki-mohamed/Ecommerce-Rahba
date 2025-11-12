import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MissionSection = () => {
  const missionPoints = [
    {
      icon: "Heart",
      title: "Preserve Traditions",
      description: "Safeguarding centuries-old Moroccan craftsmanship techniques for future generations"
    },
    {
      icon: "Users",
      title: "Empower Communities",
      description: "Creating sustainable economic opportunities for local artisan cooperatives"
    },
    {
      icon: "Globe",
      title: "Connect Cultures",
      description: "Bridging traditional Moroccan artistry with conscious global consumers"
    },
    {
      icon: "Leaf",
      title: "Sustainable Commerce",
      description: "Promoting ethical trade practices that benefit both artisans and the environment"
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
          <section id="mission"> 
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
                    Our Mission
            </h2>
          </section>

          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Rahba embodies the spirit of Morocco's traditional marketplaces (souks) reimagined for the digital age. 
            We represent authenticity, community empowerment, and sustainable commerce rooted in centuries-old craftsmanship traditions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {missionPoints?.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={point?.icon} size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {point?.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point?.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;