import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";
import Button from "../../../components/ui/Button";

const QuickViewModal = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const handleAddToCart = () => {
    onAddToCart(product?.id, quantity);
    onClose();
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  const images = product?.gallery || [product?.image];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          {/* الخلفية */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* المودال */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative bg-background rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col sm:flex-row"
          >
            {/* زر الإغلاق */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={20} />
            </Button>

            {/* 🖼️ الصورة (تختفي فالموبايل) */}
            <div className="hidden sm:flex relative flex-shrink-0 w-full sm:w-1/2 bg-muted items-center justify-center">
              <div className="aspect-square sm:h-full overflow-hidden rounded-xl">
                <Image
                  src={images[selectedImageIndex]}
                  alt={`${product?.name} - View ${selectedImageIndex + 1}`}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* البادجات */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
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
            </div>

            {/* ✅ المعلومات */}
            <div className="flex-1 p-5 sm:p-6 overflow-y-auto flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Icon name="MapPin" size={14} />
                  <span>{product?.region}</span>
                  <span>•</span>
                  <span className="text-primary">{product?.craftType}</span>
                </div>

                <h2 className="text-lg sm:text-2xl font-bold text-foreground mb-2">
                  {product?.name}
                </h2>

                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Star" size={14} className="text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-foreground">
                    {product?.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({product?.reviewCount})
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-xl font-bold text-foreground">
                    {formatPrice(product?.price)}
                  </span>
                  {product?.originalPrice && product?.originalPrice > product?.price && (
                    <span className="text-sm text-muted-foreground line-through ml-2">
                      {formatPrice(product?.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product?.description}
                </p>
              </div>

             
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
