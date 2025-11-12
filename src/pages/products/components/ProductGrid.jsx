import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { useNavigate } from 'react-router-dom'; // 👈 أضفنا هاد الاستيراد

const ProductGrid = ({ 
  products, 
  loading, 
  onQuickView, 
  onAddToWishlist, 
  wishlistedItems,
  viewMode ,
  onClearFilters 
  // 👈 خاصنا نمررو هاد prop من الصفحة الرئيسية للمنتجات
}) => {
  const navigate = useNavigate(); // 👈 باش نخدم "Browse All Products"

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(12)]?.map((_, index) => (
          <div key={index} className="bg-card rounded-xl overflow-hidden animate-pulse">
            <div className="aspect-square bg-muted" />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded w-1/2" />
              <div className="h-3 bg-muted rounded w-full" />
              <div className="flex justify-between items-center">
                <div className="h-4 bg-muted rounded w-16" />
                <div className="h-3 bg-muted rounded w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 🧩 الحالة: لا يوجد منتجات
  if (products?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <svg
            viewBox="0 0 24 24"
            className="w-12 h-12 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
            <path d="M6 6h.008v.008H6V6z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          No products found
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          We couldn't find any products matching your current filters. Try adjusting your search criteria or browse our featured collections.
        </p>

        {/* 🟠 الأزرار شغالة فعلاً */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClearFilters} // 👈 هادي تمسح الفلاتر
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Clear All Filters
          </button>

          
        </div>
      </div>
    );
  }ProductGrid

  return (<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
  className={
  viewMode === 'grid'
    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
    : 'flex flex-col gap-4'
}

>
  {products?.map((product) => (
    <ProductCard
      key={product?.id}
      product={product}
      onQuickView={onQuickView}
      onAddToWishlist={onAddToWishlist}
      isWishlisted={wishlistedItems?.includes(product?.id)}
      viewMode={viewMode} // 👈 نمرروها للبطاقة
    />
  ))}
</motion.div>

  );
};

export default ProductGrid;
