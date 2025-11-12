import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CooperativeSpotlight = () => {
  const cooperatives = [
  {
    id: 1,
    name: "Atlas Mountain Weavers",
    location: "Ouarzazate, Morocco",
    image: "https://images.unsplash.com/photo-1734501299515-a137237669df",
    alt: "Group of Berber women in colorful traditional dress sitting together weaving carpets on wooden looms in mountain village workshop",
    members: 45,
    established: 1998,
    specialty: "Traditional Berber Carpets",
    impact: "Preserved ancient weaving techniques while providing sustainable income for 45 families in remote mountain villages.",
    products: ["Wool Carpets", "Kilim Rugs", "Wall Hangings"],
    achievement: "UNESCO Recognition for Cultural Preservation"
  },
  {
    id: 2,
    name: "Safi Ceramic Masters",
    location: "Safi, Morocco",
    image: "https://images.unsplash.com/photo-1627254146317-ad962caa02ac",
    alt: "Master potter in white traditional clothing shaping clay on spinning wheel surrounded by colorful ceramic bowls and tagines in pottery workshop",
    members: 32,
    established: 1985,
    specialty: "Handcrafted Ceramics",
    impact: "Revitalized traditional pottery techniques and created employment for local artisans, becoming a model cooperative in Morocco.",
    products: ["Tagines", "Decorative Plates", "Vases"],
    achievement: "National Award for Artisan Excellence"
  },
  {
    id: 3,
    name: "Essaouira Argan Collective",
    location: "Essaouira, Morocco",
    image: "https://images.unsplash.com/photo-1603861650716-5b029cdb1467",
    alt: "Rural Moroccan women in traditional dress processing argan nuts by hand in cooperative workspace with wooden tools and baskets",
    members: 78,
    established: 2001,
    specialty: "Pure Argan Oil Products",
    impact: "Empowered rural women through argan oil production, protecting the endangered argan forest while creating economic opportunities.",
    products: ["Cosmetic Argan Oil", "Culinary Argan Oil", "Skincare Sets"],
    achievement: "Fair Trade Certified & Organic Certification"
  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12">

          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Icon name="Users" size={18} className="text-accent mr-2" />
            <span className="text-sm font-medium text-accent">Cooperative Spotlight</span>
          </div>
          <section id="cooperatives"> 

           <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 font-accent">
            Meet Our
            <span className="text-accent"> Artisan Partners</span>
          </h2> 
          </section>
          

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Behind every product is a cooperative of skilled artisans preserving Morocco's cultural heritage. Learn about the communities your purchases support.
          </p>
        </motion.div>

        <div className="space-y-12">
          {cooperatives?.map((coop, index) =>
          <motion.div
            key={coop?.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
            index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`
            }>

              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden warm-shadow">
                  <Image
                  src={coop?.image}
                  alt={coop?.alt}
                  className="w-full h-80 lg:h-96 object-cover" />

                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="flex items-center text-sm font-medium text-gray-900">
                      <Icon name="MapPin" size={16} className="mr-2 text-primary" />
                      {coop?.location}
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-primary text-white rounded-lg px-3 py-2">
                    <div className="text-sm font-medium">
                      Est. {coop?.established}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 font-accent">
                      {coop?.name}
                    </h3>
                    <div className="flex items-center text-muted-foreground mb-4">
                      <Icon name="Users" size={18} className="mr-2" />
                      <span className="font-medium">{coop?.members} Members</span>
                      <span className="mx-2">•</span>
                      <span>{coop?.specialty}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {coop?.impact}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center">
                        <Icon name="Award" size={16} className="mr-2 text-primary" />
                        Achievement
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {coop?.achievement}
                      </p>
                    </div>
                    <div className="bg-card p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center">
                        <Icon name="Package" size={16} className="mr-2 text-secondary" />
                        Products
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {coop?.products?.map((product, idx) =>
                      <span
                        key={idx}
                        className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">

                            {product}
                          </span>
                      )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16">
        </motion.div>
      </div>
    </section>);

};

export default CooperativeSpotlight;