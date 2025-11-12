import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // ✅ added for Quick Links
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import CooperativeMap from './components/CooperativeMap';
import FAQSection from './components/FAQSection';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('contact');

  const tabs = [
    { id: 'contact', label: 'Get in Touch', icon: 'MessageCircle' },
    { id: 'locations', label: 'Our Locations', icon: 'MapPin' },
    { id: 'faq', label: 'FAQ', icon: 'HelpCircle' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        {/* 🧡 Hero Section */}
        <motion.section
          className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-16 lg:py-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 cultural-pattern" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Icon name="Heart" size={16} />
              <span>Connect with Our Community</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl lg:text-5xl font-bold text-foreground mb-6 font-accent"
            >
              Let's Build Something
              <span className="text-primary block">Beautiful Together</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            >
              Whether you're interested in partnerships, wholesale opportunities, or simply want to
              learn more about our artisan cooperatives, we're here to help you connect with
              authentic Moroccan craftsmanship.
            </motion.p>
          </div>
        </motion.section>

        {/* 🧭 Navigation Tabs */}
        <motion.section
          className="bg-card border-b border-border sticky top-16 z-40"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={tab.icon} size={18} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.section>

        {/* 📩 Content Sections */}
        <motion.section
          className="py-16 lg:py-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {activeTab === 'contact' && (
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                <div>
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-foreground mb-4 font-accent">
                      Get in Touch
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      Ready to start a conversation? Fill out the form below and we'll get back to
                      you within 24 hours. For urgent partnership inquiries, don't hesitate to call
                      us directly.
                    </p>
                  </div>

                  <ContactForm />
                </div>
                <div>
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-foreground mb-4 font-accent">
                      Contact Information
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      Multiple ways to reach our team and connect with our artisan community.
                    </p>
                  </div>
                  <ContactInfo />
                </div>
              </motion.div>
            )}

            {activeTab === 'locations' && (
              <motion.div variants={itemVariants}>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-4 font-accent">
                    Visit Our Cooperatives
                  </h2>
                  <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                    Experience the magic of traditional Moroccan craftsmanship firsthand. Visit our
                    cooperative locations across Morocco to meet artisans, see their work, and
                    understand the cultural heritage behind each piece.
                  </p>
                </div>
                <CooperativeMap />
              </motion.div>
            )}

            {activeTab === 'faq' && (
              <motion.div variants={itemVariants}>
                <FAQSection />
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* 🧡 Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* 🏛️ Brand Info */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 text-primary-foreground"
                      fill="currentColor"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-accent">Rahba Cooperative</h3>
                    <p className="text-sm opacity-80">Preserving Traditions</p>
                  </div>
                </div>
                <p className="text-sm opacity-80 mb-4 max-w-md">
                  Connecting global consumers with authentic Moroccan craftsmanship while supporting
                  artisan cooperatives and preserving cultural heritage.
                </p>
                <div className="flex space-x-4">
                  {['Instagram', 'Facebook', 'Twitter', 'Youtube'].map((social) => (
                    <a
                      key={social}
                      href={`https://${social.toLowerCase()}.com/rahbacooperative`}
                      className="w-8 h-8 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors"
                    >
                      <Icon name={social} size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* 🔗 Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li>
                    <Link to="/" className="hover:text-primary transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/products" className="hover:text-primary transition-colors">
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-primary transition-colors">
                      About
                    </Link>
                  </li>
                </ul>
              </div>

              {/* 📞 Contact Info */}
              <div>
                <h4 className="font-semibold mb-4">Contact Info</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li>hello@rahbacooperative.com</li>
                  <li>+212 5 24 38 79 00</li>
                  <li>Marrakech, Morocco</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm opacity-60">
              <p>
                &copy; {new Date().getFullYear()} Rahba Cooperative. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Contact;
