import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onQuickView, viewMode }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  const handleImageLoad = () => setImageLoaded(true);

  const formatPrice = (price) => {
    if (!price && price !== 0) return '';
    return `${price.toFixed(2)} DH`;
  };

  // 🛒 Add to Cart
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('rahba_cart')) || [];
    const exists = cart.find((item) => item.id === product.id);

    if (!exists) {
      cart.push(product);
      localStorage.setItem('rahba_cart', JSON.stringify(cart));
    }
    navigate('/cart');
  };

  // ❤️ Add to Favorites
  const addToFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem('rahba_favorites')) || [];
    const exists = favorites.find((item) => item.id === product.id);

    if (!exists) {
      favorites.push(product);
      localStorage.setItem('rahba_favorites', JSON.stringify(favorites));
    }
    navigate('/favorites');
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4 }}
      className={`group bg-card rounded-xl overflow-hidden warm-shadow hover:shadow-lg transition-all duration-300 ${
        viewMode === 'list' ? 'flex items-center gap-6 p-4' : ''
      }`}
    >
      {/* 🖼️ Image */}
      <div
        className={`relative overflow-hidden bg-muted ${
          viewMode === 'list'
            ? 'w-40 h-40 flex-shrink-0 rounded-lg'
            : 'aspect-square'
        }`}
      >
        <Image
          src={product?.image}
          alt={product?.imageAlt}
          className={`object-cover w-full h-full transition-all duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleImageLoad}
        />

        {!imageLoaded && <div className="absolute inset-0 bg-muted animate-pulse" />}

        {/* ❤️ + 👁️ Buttons */}
        <div
          className={`absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300`}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={addToFavorites}
            className="bg-white/90 hover:bg-white text-muted-foreground hover:text-red-500"
            title="Add to Favorites"
          >
            <Icon name="Heart" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onQuickView(product)}
            className="bg-white/90 hover:bg-white text-muted-foreground hover:text-foreground"
            title="Quick View"
          >
            <Icon name="Eye" size={16} />
          </Button>
        </div>

        {/* 🏷️ Labels */}
        {viewMode !== 'list' && (
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {product?.isNew && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                New
              </span>
            )}
            {product?.isFairTrade && (
              <span className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full font-medium">
                Fair Trade
              </span>
            )}
          </div>
        )}
      </div>

      {/* 📦 Product Info */}
      <div className={`p-4 flex-1 flex flex-col justify-between`}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Icon name="MapPin" size={12} />
              <span>{product?.region}</span>
            </div>
            <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">
              {product?.craftType}
            </span>
          </div>

          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product?.name}
          </h3>

          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
            {product?.culturalContext}
          </p>

          <div className="flex items-center justify-between mb-3">
            <div className="flex flex-col">
              <span className="font-bold text-foreground">
                {formatPrice(product?.price)}
              </span>
              {product?.originalPrice && product?.originalPrice > product?.price && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product?.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className="text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-foreground">
                {product?.rating}
              </span>
              <span className="text-xs text-muted-foreground">
                ({product?.reviewCount})
              </span>
            </div>
          </div>

         
        </div>

        {/* 🛒 Add to Cart */}
        <div className="mt-4">
          <Button
            variant="default"
            fullWidth
            size="sm"
            iconName="ShoppingCart"
            iconPosition="left"
            className="bg-primary hover:bg-primary/90"
            onClick={addToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
