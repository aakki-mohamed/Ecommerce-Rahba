import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 1500);
  };

  const benefits = [
    {
      id: 1,
      icon: "Sparkles",
      title: "Artisan Stories",
      description: "Weekly features on cooperative members and their crafts"
    },
    {
      id: 2,
      icon: "Tag",
      title: "Exclusive Offers",
      description: "Early access to new collections and member-only discounts"
    },
    {
      id: 3,
      icon: "Calendar",
      title: "Cultural Events",
      description: "Invitations to virtual workshops and cultural celebrations"
    },
    {
      id: 4,
      icon: "TrendingUp",
      title: "Impact Updates",
      description: "Monthly reports on community impact and preservation efforts"
    }
  ];

  if (isSubscribed) {
    return (
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircle" size={40} className="text-success" />
            </div>
            <section id="newsletter">  
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 font-accent">
              Welcome to Our Community!
              </h2>
            </section>

            
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for joining our mission to preserve Moroccan craftsmanship.
              You'll receive your first artisan story within 24 hours.
            </p>
            <Button
              variant="outline"
              onClick={() => setIsSubscribed(false)}
              iconName="ArrowLeft"
              iconPosition="left"
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              Subscribe Another Email
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          {/* قلبنا الأعمدة */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* RIGHT SIDE - BENEFITS */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2 lg:order-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name={benefit.icon} size={16} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center text-sm text-muted-foreground">
                <Icon name="Shield" size={16} className="mr-2 text-success" />
                <span>We respect your privacy. Unsubscribe at any time.</span>
              </div>
            </motion.div>

            {/* LEFT SIDE - TITLE + PARAGRAPH */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-1 lg:order-1"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Icon name="Mail" size={18} className="text-primary mr-2" />
                <span className="text-sm font-medium text-primary">Stay Connected</span>
              </div>

              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 font-accent">
                Join Our <span className="text-primary">Artisan Community</span>
              </h2>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Get exclusive access to artisan stories, new product launches, cultural insights, and impact updates.
                Be the first to discover authentic Moroccan crafts and support the communities behind them.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
