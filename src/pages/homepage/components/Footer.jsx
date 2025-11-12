import React from 'react';
import { HashLink } from "react-router-hash-link";
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Discover",
      links: [
        { name: "All Products", path: "/products" },
        { name: "New Arrivals", path: "/products?filter=new" },
        { name: "Best Sellers", path: "/products?filter=popular" },
        { name: "Categories", path: "/products?filter=categories" },
        { name: "Gift Ideas", path: "/products?filter=gifts" },
      ],
    },
    {
      title: "About Us",
      links: [
        { name: "Our Mission", path: "/about#mission" },
        { name: "Our Team", path: "/about#team" },
        { name: "Founder Story", path: "/about#founder" },
        { name: "Impact Metrics", path: "/about#impact" },
        { name: "Sustainability", path: "/about#sustainability" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", path: "/contact" },
        { name: "FAQ", path: "/contact#faq" },
      ]
    },
    {
      title: "Community",
      links: [
        { name: "Partnerships", path: "/about#partnerships" },
        { name: "Cooperatives", path: "/homepage#cooperatives" },
        { name: "Testimonials", path: "/homepage#testimonials" },
        { name: "Events", path: "/community/events" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "Facebook", url: "https://facebook.com/rahbacooperative" },
    { name: "Instagram", icon: "Instagram", url: "https://instagram.com/rahbacooperative" },
    { name: "Twitter", icon: "Twitter", url: "https://twitter.com/rahbacooperative" },
    { name: "YouTube", icon: "Youtube", url: "https://youtube.com/rahbacooperative" },
    { name: "Pinterest", icon: "Image", url: "https://pinterest.com/rahbacooperative" }
  ];

  const certifications = [
    { name: "Fair Trade Certified", icon: "Award" },
    { name: "UNESCO Partnership", icon: "Globe" },
    { name: "Organic Certified", icon: "Leaf" },
    { name: "Carbon Neutral", icon: "Zap" }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-12">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <HashLink smooth to="/homepage" className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-white"
                    fill="currentColor"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-accent">
                    Rahba Cooperative
                  </h3>
                  <p className="text-sm text-gray-400 -mt-1">
                    Preserving Traditions
                  </p>
                </div>
              </HashLink>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Connecting authentic Moroccan craftsmanship with conscious consumers worldwide. 
                Every purchase preserves tradition and empowers artisan communities.
              </p>

              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <Icon name="MapPin" size={18} className="mr-3 text-primary" />
                  <span className="text-sm">Marrakech, Morocco & Global Shipping</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Icon name="Phone" size={18} className="mr-3 text-primary" />
                  <span className="text-sm">+212 524 123 456</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Icon name="Mail" size={18} className="mr-3 text-primary" />
                  <span className="text-sm">hello@rahbacooperative.com</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h4 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <HashLink
                      smooth
                      to={link.path}
                      className="text-gray-300 hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </HashLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links & Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-gray-700"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Social Links */}
            <div>
              <h5 className="text-sm font-semibold mb-4 text-white">Follow Our Journey</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors"
                    aria-label={social.name}
                  >
                    <Icon name={social.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h5 className="text-sm font-semibold mb-4 text-white">Our Certifications</h5>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-center space-x-2 text-gray-300"
                  >
                    <Icon name={cert.icon} size={16} className="text-primary" />
                    <span className="text-xs">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-gray-900">
        <div className="container mx-auto px-4 lg:px-6 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} Rahba Cooperative. All rights reserved. Preserving Moroccan heritage through ethical commerce.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
