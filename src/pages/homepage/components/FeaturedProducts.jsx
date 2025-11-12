import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

const FeaturedProducts = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: 'Berber Wool Carpet',
      price: 299,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1646092599606-a78af3fb92fb',
      alt: 'Handwoven Berber carpet',
      region: 'Atlas Mountains',
      badge: 'Best Seller',
      rating: 4.9,
      reviews: 127,
      isNew: false,
      isFavorite: false,
    },
    {
      id: 2,
      name: 'Ceramic Tagine Set',
      price: 89,
      image: 'https://images.unsplash.com/photo-1706793986649-5c6516491489',
      alt: 'Traditional Moroccan tagine',
      region: 'Safi',
      badge: 'New Arrival',
      rating: 4.8,
      reviews: 89,
      isNew: true,
      isFavorite: true,
    },
    {
      id: 3,
      name: 'Argan Oil Beauty Set',
      price: 45,
      originalPrice: 65,
      image: 'https://images.unsplash.com/photo-1676994904360-94f50f3870d3',
      alt: 'Argan oil bottles',
      region: 'Essaouira',
      badge: 'Limited Edition',
      rating: 4.7,
      reviews: 203,
      isNew: false,
      isFavorite: false,
    },
    {
      id: 4,
      name: 'Leather Babouche Slippers',
      price: 65,
      image: 'https://images.unsplash.com/photo-1703679640466-614527faa89d',
      alt: 'Leather babouche slippers',
      region: 'Fez',
      badge: 'Handcrafted',
      rating: 4.6,
      reviews: 156,
      isNew: false,
      isFavorite: true,
    },
  ];

  const addToCart = (product) => {
    const storedCart = JSON.parse(localStorage.getItem('rahba_cart')) || [];
    const existingIndex = storedCart.findIndex((item) => item.id === product.id);

    if (existingIndex !== -1) {
      storedCart[existingIndex].quantity += 1;
    } else {
      storedCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('rahba_cart', JSON.stringify(storedCart));

    navigate('/cart');
  };

  return (
    <section className='py-16 lg:py-24 bg-muted/30'>
      <div className='container mx-auto px-4 lg:px-6'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className='text-center mb-12'
        >
          <div className='inline-flex items-center px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6'>
            <Icon name='Sparkles' size={18} className='text-secondary mr-2' />
            <span className='text-sm font-medium text-secondary'>Featured Collection</span>
          </div>

          <h2 className='text-3xl lg:text-5xl font-bold text-foreground mb-6 font-accent'>
            Discover Authentic
            <span className='text-secondary'> Moroccan Crafts</span>
          </h2>
        </motion.div>

        {/* 🧺 عرض المنتجات */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12'>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className='bg-card rounded-xl overflow-hidden shadow-lg group'
            >
              <div className='relative aspect-square overflow-hidden'>
                <Image
                  src={product.image}
                  alt={product.alt}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />

                <div className='absolute top-3 left-3'>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      product.isNew ? 'bg-secondary text-white' : 'bg-primary text-white'
                    }`}
                  >
                    {product.badge}
                  </span>
                </div>
              </div>

              <div className='p-4'>
                <div className='flex items-center justify-between mb-2'>
                  <span className='text-xs text-muted-foreground font-medium'>
                    {product.region}
                  </span>
                  <div className='flex items-center'>
                    <Icon name='Star' size={14} className='text-yellow-400 fill-current' />
                    <span className='text-xs text-muted-foreground ml-1'>
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                </div>

                <h3 className='font-semibold text-foreground mb-1 line-clamp-1'>{product.name}</h3>

                <div className='flex items-center justify-between'>
                  <div className='flex items-center space-x-2'>
                    <span className='text-lg font-bold text-foreground'>{product.price} DH</span>
                    {product.originalPrice && (
                      <span className='text-sm text-muted-foreground line-through'>
                        {product.originalPrice} DH
                      </span>
                    )}
                  </div>

                  <Button
                    variant='ghost'
                    size='sm'
                    iconName='ShoppingCart'
                    className='text-primary hover:bg-primary hover:text-white'
                    onClick={() => addToCart(product)}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className='text-center'
        >
          <Link to='/products'>
            <Button
              variant='outline'
              size='lg'
              iconName='ArrowRight'
              iconPosition='right'
              className='border-primary text-primary hover:bg-primary hover:text-white px-8'
            >
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
