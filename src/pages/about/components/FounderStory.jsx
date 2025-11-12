import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';

const FounderStory = () => {
  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}>

            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1713489199832-00d1acc6f5ef"
                alt="Portrait of Moroccan entrepreneur in traditional attire standing in artisan workshop with pottery and textiles in background"
                className="w-full h-96 object-cover rounded-lg warm-shadow" />

              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">2019</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6">
              <section id="founder"> 
                <h2 className="text-3xl md:text-4xl font-bold text-foreground font-accent">
              The Story Behind Rahba
            </h2>
                 </section>

              

            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2019 by Youssef Benali, a Moroccan entrepreneur passionate about preserving his country's rich artisan heritage, 
                Rahba was born from a simple yet powerful vision: to create a bridge between traditional Moroccan craftsmanship and the global market.
              </p>
              <p>
                Growing up in Fez, Youssef witnessed firsthand how globalization threatened traditional crafts. Many skilled artisans struggled 
                to find markets for their work, while authentic Moroccan products were increasingly difficult for international consumers to access.
              </p>
              <p>
                "I realized that technology could be the solution," Youssef explains. "By creating a digital platform that tells the stories 
                of our artisans and guarantees authenticity, we could preserve our cultural heritage while providing sustainable livelihoods 
                for our communities."
              </p>
            </div>
            <div className="flex items-center space-x-4 pt-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">YB</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">Youssef Benali</p>
                <p className="text-sm text-muted-foreground">Founder & CEO</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default FounderStory;