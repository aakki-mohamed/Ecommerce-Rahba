import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const PartnershipsSection = () => {
  const partnerships = [
    {
      icon: "Building",
      name: "Moroccan Ministry of Handicrafts",
      type: "Government Partner",
      description: "Official recognition and support for cultural preservation initiatives"
    },
    {
      icon: "Award",
      name: "UNESCO Creative Cities Network",
      type: "Cultural Organization",
      description: "Collaboration on safeguarding intangible cultural heritage"
    },
    {
      icon: "Leaf",
      name: "Fair Trade International",
      type: "Certification Body",
      description: "Ensuring ethical trade practices and fair compensation"
    },
    {
      icon: "Globe",
      name: "Global Artisan Alliance",
      type: "Industry Network",
      description: "Connecting traditional craftspeople with international markets"
    }
  ];

  const testimonials = [
    {
      id: 1,
      company: "Heritage Home Boutique",
      location: "New York, USA",
      testimonial: `Rahba has been our most reliable partner for authentic Moroccan crafts. 
                   The quality is exceptional and the stories behind each piece resonate with our customers.`,
      contact: "Sarah Mitchell, Buyer",
      partnership: "2+ years"
    },
    {
      id: 2,
      company: "Artisan Collective Europe",
      location: "London, UK",
      testimonial: `Working with Rahba has transformed our Moroccan collection. 
                   Their commitment to authenticity and fair trade aligns perfectly with our values.`,
      contact: "James Thompson, Director",
      partnership: "3+ years"
    },
    {
      id: 3,
      company: "Cultural Treasures Gallery",
      location: "Toronto, Canada",
      testimonial: `The partnership with Rahba has allowed us to offer genuine Moroccan artistry 
                   while supporting traditional communities. Our customers love the authentic stories.`,
      contact: "Maria Rodriguez, Owner",
      partnership: "1+ year"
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
          <section id="partnerships">
             <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
            Partnerships & Recognition
          </h2>
             </section>
         
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Collaborating with organizations worldwide to preserve cultural heritage and promote sustainable commerce
          </p>
        </motion.div>

        {/* Official Partnerships */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Official Partners
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerships?.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg warm-shadow text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={partner?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {partner?.name}
                </h4>
                <p className="text-primary text-sm font-medium mb-2">
                  {partner?.type}
                </p>
                <p className="text-muted-foreground text-sm">
                  {partner?.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Wholesale Testimonials */}
        <div>
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Wholesale Partner Testimonials
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) => (
              <motion.div
                key={testimonial?.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg warm-shadow hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial?.company}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {testimonial?.location}
                    </p>
                  </div>
                  <div className="bg-primary/10 px-3 py-1 rounded-full">
                    <span className="text-primary text-xs font-medium">
                      {testimonial?.partnership}
                    </span>
                  </div>
                </div>
                
                <blockquote className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                  "{testimonial?.testimonial}"
                </blockquote>
                
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                    <Icon name="User" size={16} className="text-primary" />
                  </div>
                  <p className="text-foreground text-sm font-medium">
                    {testimonial?.contact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          
        </motion.div>
      </div>
    </section>
  );
};

export default PartnershipsSection;