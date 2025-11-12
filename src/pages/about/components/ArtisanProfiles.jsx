import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ArtisanProfiles = () => {
  const artisans = [
  {
    id: 1,
    name: "Fatima El Mansouri",
    craft: "Traditional Pottery",
    location: "Safi, Morocco",
    experience: "25 years",
    image: "https://images.unsplash.com/photo-1655664768406-e4a709c65779",
    imageAlt: "Middle-aged Moroccan woman with kind eyes wearing traditional headscarf, sitting at pottery wheel with clay vessels in background",
    story: `Fatima learned pottery from her grandmother at age 12. Today, she leads a cooperative of 15 women artisans, 
              creating beautiful ceramics using techniques passed down through generations. Her work supports her family 
              and preserves the ancient art of Safi pottery.`,
    specialties: ["Ceramic Bowls", "Decorative Plates", "Traditional Tagines"]
  },
  {
    id: 2,
    name: "Ahmed Benali",
    craft: "Leather Craftsmanship",
    location: "Fez, Morocco",
    experience: "18 years",
    image: "https://images.unsplash.com/photo-1684931933980-a0412609e675",
    imageAlt: "Skilled Moroccan leather craftsman with weathered hands working on traditional leather goods in workshop filled with tools and hides",
    story: `Ahmed is a master leather craftsman from Fez's famous tanneries. He specializes in creating premium leather goods 
              using traditional methods. His cooperative employs 22 artisans and is known for producing some of Morocco's 
              finest leather products.`,
    specialties: ["Leather Bags", "Traditional Babouches", "Decorative Items"]
  },
  {
    id: 3,
    name: "Aicha Ouali",
    craft: "Textile Weaving",
    location: "Tetouan, Morocco",
    experience: "30 years",
    image: "https://images.unsplash.com/photo-1730432447904-d0d408ad15c1",
    imageAlt: "Experienced Moroccan textile weaver with gentle smile working at traditional loom with colorful threads and patterns visible",
    story: `Aicha is renowned for her intricate textile work and traditional weaving techniques. She has trained over 40 women 
              in her community, helping them develop skills that provide economic independence while preserving cultural heritage.`,
    specialties: ["Berber Rugs", "Traditional Textiles", "Decorative Fabrics"]
  }];


  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent mb-6">
            Meet Our Artisans
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The skilled craftspeople behind every authentic piece, preserving traditions while building sustainable futures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {artisans?.map((artisan, index) =>
          <motion.div
            key={artisan?.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-card rounded-lg overflow-hidden warm-shadow hover:shadow-lg transition-shadow duration-300">

              <div className="relative">
                <Image
                src={artisan?.image}
                alt={artisan?.imageAlt}
                className="w-full h-64 object-cover" />

                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {artisan?.experience}
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {artisan?.name}
                  </h3>
                  <p className="text-primary font-medium mb-1">
                    {artisan?.craft}
                  </p>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Icon name="MapPin" size={16} className="mr-1" />
                    {artisan?.location}
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {artisan?.story}
                </p>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {artisan?.specialties?.map((specialty, idx) =>
                  <span
                    key={idx}
                    className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">

                        {specialty}
                      </span>
                  )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

};

export default ArtisanProfiles;