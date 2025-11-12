import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TeamSection = () => {
  const teamMembers = [
  {
    id: 1,
    name: "Youssef Benali",
    role: "Founder & CEO",
    expertise: "Cultural Heritage & Business Strategy",
    image: "https://images.unsplash.com/photo-1723990720514-65968a7d517b",
    imageAlt: "Professional headshot of Moroccan businessman in navy suit with confident smile in modern office setting",
    bio: "Born in Fez, Youssef combines deep cultural knowledge with modern business acumen to bridge traditional craftsmanship with global markets.",
  },
  {
    id: 2,
    name: "Amina Chakir",
    role: "Head of Artisan Relations",
    expertise: "Cooperative Development & Cultural Preservation",
    image: "https://images.unsplash.com/photo-1677594333284-68463516a828",
    imageAlt: "Professional portrait of Moroccan woman with warm smile wearing traditional jewelry and modern blazer in office environment",
    bio: "With 15 years in cooperative development, Amina ensures authentic partnerships and fair compensation for all artisan communities.",
  },
  {
    id: 3,
    name: "Hassan Alami",
    role: "Quality & Authenticity Director",
    expertise: "Traditional Crafts & Quality Assurance",
    image: "https://images.unsplash.com/photo-1655664767329-f560cf1a6e6d",
    imageAlt: "Distinguished Moroccan craftsman with graying beard examining traditional pottery in workshop filled with authentic artifacts",
    bio: "A master craftsman himself, Hassan verifies the authenticity and quality of every product while maintaining traditional standards.",
  },
  {
    id: 4,
    name: "Laila Benjelloun",
    role: "Sustainability Officer",
    expertise: "Environmental Impact & Sustainable Practices",
    image: "https://images.unsplash.com/photo-1729737926223-ef76b4ce64e0",
    imageAlt: "Young Moroccan environmental specialist with bright smile holding sustainable materials in eco-friendly workspace with plants",
    bio: "Laila leads our sustainability initiatives, ensuring that traditional craftsmanship contributes to environmental preservation.",
  }];


  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <section id="team"> 
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
                        Our Team
                      </h2>
          </section>

         
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Passionate individuals with deep cultural expertise and commitment to preserving Morocco's artisan heritage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers?.map((member, index) =>
          <motion.div
            key={member?.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-background rounded-lg overflow-hidden warm-shadow hover:shadow-lg transition-shadow duration-300 group">

              <div className="relative">
                <Image
                src={member?.image}
                alt={member?.imageAlt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {member?.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-2">
                  {member?.role}
                </p>
                <p className="text-muted-foreground text-xs mb-3">
                  {member?.expertise}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {member?.bio}
                </p>
                
                <div className="flex items-center space-x-3">
                 
                 
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

};

export default TeamSection;