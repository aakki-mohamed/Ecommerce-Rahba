import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const TimelineSection = () => {
  const milestones = [
    {
      year: "2019",
      title: "Foundation",
      description: "Rahba Cooperative founded by Youssef Benali with the first 3 artisan cooperatives in Fez",
      icon: "Rocket",
      stats: "3 cooperatives, 25 artisans"
    },
    {
      year: "2020",
      title: "Digital Platform Launch",
      description: "Official website launch with e-commerce capabilities and first international orders",
      icon: "Globe",
      stats: "500+ products, 12 countries"
    },
    {
      year: "2021",
      title: "Sustainability Certification",
      description: "Achieved Fair Trade certification and launched carbon-neutral shipping program",
      icon: "Award",
      stats: "95% sustainable materials"
    },
    {
      year: "2022",
      title: "Expansion & Recognition",
      description: "Expanded to 12 cooperatives and received UNESCO Creative Cities Network recognition",
      icon: "Building",
      stats: "12 cooperatives, 150 artisans"
    },
    {
      year: "2023",
      title: "International Partnerships",
      description: "Established wholesale partnerships across North America and Europe",
      icon: "Handshake",
      stats: "25+ retail partners"
    },
    {
      year: "2024",
      title: "Cultural Impact",
      description: "Reached 18 cooperatives and launched cultural preservation education programs",
      icon: "Heart",
      stats: "247 artisans, 8 cultural awards"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <section id="artisan-stories" >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
                        Our Journey
                      </h2>
        </section>

          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Five years of growth, partnerships, and impact in preserving Moroccan artisan traditions
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary/20 hidden lg:block"></div>

          <div className="space-y-12">
            {milestones?.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex-col lg:space-x-8`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center lg:text-left mb-8 lg:mb-0`}>
                  <div className="bg-card p-6 rounded-lg warm-shadow hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center justify-center lg:justify-start space-x-2 mb-3">
                      <span className="text-2xl font-bold text-primary">
                        {milestone?.year}
                      </span>
                      <div className="bg-primary/10 px-2 py-1 rounded-md">
                        <span className="text-primary text-xs font-medium">
                          {milestone?.stats}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {milestone?.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone?.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center warm-shadow">
                    <Icon name={milestone?.icon} size={24} className="text-primary-foreground" />
                  </div>
                  {/* Timeline connector for mobile */}
                  {index < milestones?.length - 1 && (
                    <div className="absolute top-16 left-1/2 transform -translate-x-px w-0.5 h-12 bg-primary/20 lg:hidden"></div>
                  )}
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-primary/5 rounded-lg p-8">
            <Icon name="Target" size={48} className="text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Looking Ahead: 2025 & Beyond
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Our vision includes expanding to 50 cooperatives, launching a cultural education center, 
              and establishing Rahba as the global leader in authentic Moroccan artisan commerce.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="bg-card p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-1">50 Cooperatives</h4>
                <p className="text-sm text-muted-foreground">Expanding our artisan network</p>
              </div>
              <div className="bg-card p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-1">Cultural Center</h4>
                <p className="text-sm text-muted-foreground">Education & preservation hub</p>
              </div>
              <div className="bg-card p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-1">Global Leadership</h4>
                <p className="text-sm text-muted-foreground">Authentic artisan commerce</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;