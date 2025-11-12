import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import ProductGrid from './components/ProductGrid';
import QuickViewModal from './components/QuickViewModal';

const ProductsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    region: [],
    craftType: [],
    cooperative: [],
    culturalImpact: [],
    priceMin: '',
    priceMax: ''
  });
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlistedItems, setWishlistedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Mock Products Data
  const mockProducts = [
  {
    id: 1,
    name: "Hand-Woven Berber Carpet - Atlas Mountains Collection",
    image: "https://images.unsplash.com/photo-1682023334095-04dca0726156",
    imageAlt: "Intricate hand-woven Berber carpet with geometric patterns in warm earth tones displayed on wooden floor",
    price: 285,
    originalPrice: 320,
    rating: 4.8,
    reviewCount: 47,
    region: "Marrakech",
    craftType: "Textiles & Rugs",
    cooperative: "Atlas Mountain Weavers",
    artisan: {
      name: "Fatima El Mansouri",
      avatar: "https://images.unsplash.com/photo-1720873708731-596ff0523d4f",
      avatarAlt: "Portrait of Moroccan woman weaver with traditional headscarf smiling warmly"
    },
    culturalContext: "Traditional Amazigh patterns passed down through generations, each symbol tells a story of mountain life.",
    description: `This exquisite Berber carpet represents centuries of weaving tradition from the Atlas Mountains. Each geometric pattern carries deep cultural meaning, from fertility symbols to protection motifs. Hand-woven using traditional techniques passed down through generations of Amazigh women, this piece takes approximately 3 months to complete.\n\nThe natural wool is sourced from local sheep and dyed using traditional plant-based colors including saffron, henna, and pomegranate. The intricate knotting technique creates a durable yet soft texture that improves with age.`,
    specifications: {
      dimensions: "6\' x 9'",
      material: "100% Natural Wool",
      technique: "Hand-knotted",
      origin: "Atlas Mountains"
    },
    gallery: [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500"],

    isNew: true,
    isFairTrade: true,
    culturalImpactScore: 5
  },
  {
    id: 2,
    name: "Zellige Ceramic Serving Platter - Fez Artisan Collection",
    image: "https://images.unsplash.com/photo-1579069498638-8deba61890d2",
    imageAlt: "Beautiful handcrafted zellige ceramic platter with intricate blue and white geometric patterns",
    price: 125,
    rating: 4.9,
    reviewCount: 63,
    region: "Fez",
    craftType: "Pottery & Ceramics",
    cooperative: "Medina Traditional Crafters",
    artisan: {
      name: "Ahmed Ben Youssef",
      avatar: "https://images.unsplash.com/photo-1686471714798-141d5138ee80",
      avatarAlt: "Portrait of skilled Moroccan ceramic artisan with clay-stained hands in traditional workshop"
    },
    culturalContext: "Zellige art form dating back to the 10th century, representing Islamic geometric perfection.",
    description: `This stunning zellige platter showcases the ancient art of Moroccan ceramic craftsmanship. Each piece is hand-cut and glazed using techniques that have remained unchanged for over a thousand years. The intricate geometric patterns reflect Islamic artistic principles of infinite repetition and mathematical precision.\n\nThe clay is sourced from the hills around Fez and shaped entirely by hand. The distinctive crackled glaze is achieved through a complex firing process that requires years of experience to master.`,
    specifications: {
      diameter: "14 inches",
      material: "Natural Clay & Glaze",
      technique: "Hand-thrown & Glazed",
      origin: "Fez Medina"
    },
    isFairTrade: true,
    culturalImpactScore: 4
  },
  {
    id: 3,
    name: "Argan Oil Beauty Set - Essaouira Cooperative",
    image: "https://images.unsplash.com/photo-1667242003572-96caaf8ac5c4",
    imageAlt: "Elegant glass bottles of golden argan oil with traditional Moroccan packaging and argan nuts",
    price: 89,
    originalPrice: 110,
    rating: 4.7,
    reviewCount: 128,
    region: "Essaouira",
    craftType: "Beauty & Wellness",
    cooperative: "Berber Women Collective",
    artisan: {
      name: "Aicha Tafraout",
      avatar: "https://images.unsplash.com/photo-1660092783120-6c2c991b7c78",
      avatarAlt: "Portrait of Berber woman in colorful traditional dress processing argan nuts"
    },
    culturalContext: "Liquid gold of Morocco, traditionally processed by Berber women using ancient techniques.",
    description: `This premium argan oil set represents the traditional knowledge of Berber women who have been processing argan nuts for centuries. Known as 'liquid gold,' argan oil is extracted from the kernels of the argan tree, which grows only in southwestern Morocco.\n\nThe oil is cold-pressed using traditional stone mills, preserving all its natural properties. This cooperative empowers rural women by providing fair wages and preserving traditional knowledge while supporting reforestation efforts.`,
    specifications: {
      volume: "100ml + 50ml",
      purity: "100% Pure Argan Oil",
      extraction: "Cold-pressed",
      certification: "Organic & Fair Trade"
    },
    isNew: false,
    isFairTrade: true,
    culturalImpactScore: 5
  },
  {
    id: 4,
    name: "Handcrafted Leather Babouche Slippers - Traditional Design",
    image: "https://images.unsplash.com/photo-1611848481521-62cd936d6aa7",
    imageAlt: "Pair of traditional Moroccan leather babouche slippers in rich brown with gold embroidery",
    price: 65,
    rating: 4.6,
    reviewCount: 89,
    region: "Marrakech",
    craftType: "Leather Goods",
    cooperative: "Medina Traditional Crafters",
    artisan: {
      name: "Youssef El Fassi",
      avatar: "https://images.unsplash.com/photo-1684931933980-a0412609e675",
      avatarAlt: "Portrait of experienced Moroccan leather craftsman working with traditional tools"
    },
    culturalContext: "Traditional footwear worn by Moroccan royalty, symbolizing comfort and elegance.",
    description: `These authentic babouche slippers are handcrafted using traditional techniques passed down through generations of Moroccan leather artisans. Made from soft, supple leather that's been naturally tanned using traditional methods, each pair is individually cut, stitched, and finished by hand.\n\nThe distinctive pointed toe and backless design make them perfect for indoor wear, while the quality leather ensures they develop a beautiful patina over time.`,
    specifications: {
      material: "Natural Leather",
      sizes: "EU 36-45",
      technique: "Hand-stitched",
      origin: "Marrakech Medina"
    },
    culturalImpactScore: 3
  },
  {
    id: 5,
    name: "Silver Berber Jewelry Set - Amazigh Heritage Collection",
    image: "https://images.unsplash.com/photo-1634413161020-3912ffcdbeb3",
    imageAlt: "Ornate silver Berber jewelry set with traditional geometric patterns and turquoise stones",
    price: 195,
    rating: 4.8,
    reviewCount: 34,
    region: "Chefchaouen",
    craftType: "Jewelry",
    cooperative: "Atlas Mountain Weavers",
    artisan: {
      name: "Moha Amellal",
      avatar: "https://images.unsplash.com/photo-1616063297798-ef1ac8be94a5",
      avatarAlt: "Portrait of Berber silversmith with traditional tools and intricate jewelry pieces"
    },
    culturalContext: "Sacred symbols of protection and identity worn by Amazigh women for centuries.",
    description: `This exquisite silver jewelry set represents the rich heritage of Amazigh (Berber) culture. Each piece is handcrafted using traditional silversmithing techniques that have been preserved for over a millennium. The intricate geometric patterns and symbols carry deep spiritual meaning, often serving as talismans for protection and prosperity.\n\nThe silver is sourced ethically and worked entirely by hand using traditional tools. The turquoise stones are carefully selected for their quality and spiritual significance in Berber culture.`,
    specifications: {
      material: "Sterling Silver & Turquoise",
      weight: "120g",
      technique: "Hand-forged",
      origin: "Atlas Mountains"
    },
    isLimitedEdition: true,
    isFairTrade: true,
    culturalImpactScore: 5
  },
  {
    id: 6,
    name: "Moroccan Thuya Wood Jewelry Box - Essaouira Craft",
    image: "https://images.unsplash.com/photo-1531164659940-21e9011115f7",
    imageAlt: "Intricately carved thuya wood jewelry box with mother-of-pearl inlay and geometric patterns",
    price: 145,
    originalPrice: 165,
    rating: 4.7,
    reviewCount: 52,
    region: "Essaouira",
    craftType: "Woodwork",
    cooperative: "Coastal Artisan Makers",
    artisan: {
      name: "Hassan Tazi",
      avatar: "https://images.unsplash.com/photo-1734714403603-0edb10060162",
      avatarAlt: "Portrait of skilled Moroccan woodworker carving intricate patterns in thuya wood"
    },
    culturalContext: "Thuya wood, unique to Morocco, carved into treasured keepsakes for generations.",
    description: `This beautiful jewelry box is crafted from thuya wood, a rare and aromatic wood that grows only in the Atlas Mountains of Morocco. The intricate marquetry work combines thuya with mother-of-pearl inlay, creating stunning geometric patterns that are characteristic of Moroccan craftsmanship.\n\nEach box is entirely handmade, from the initial wood selection to the final polishing. The natural oils in thuya wood give it a distinctive fragrance and beautiful grain pattern that makes each piece unique.`,
    specifications: {
      material: "Thuya Wood & Mother-of-Pearl",
      dimensions: "8\" x 6\" x 4\"",
      technique: "Hand-carved Marquetry",
      origin: "Essaouira"
    },
    culturalImpactScore: 4
  },
  {
    id: 7,
    name: "Traditional Moroccan Tagine - Handmade Clay Cookware",
    image: "https://images.unsplash.com/photo-1706793986649-5c6516491489",
    imageAlt: "Traditional Moroccan clay tagine with conical lid and colorful geometric painted designs",
    price: 75,
    rating: 4.5,
    reviewCount: 76,
    region: "Fez",
    craftType: "Pottery & Ceramics",
    cooperative: "Sahara Desert Artisans",
    artisan: {
      name: "Khadija Benali",
      avatar: "https://images.unsplash.com/photo-1596579546315-2d3567eba55b",
      avatarAlt: "Portrait of Moroccan woman potter shaping clay tagine with traditional techniques"
    },
    culturalContext: "Essential cookware for traditional Moroccan cuisine, designed for slow, flavorful cooking.",
    description: `This authentic tagine is handcrafted using traditional pottery techniques that have been perfected over centuries. Made from natural clay sourced from the Atlas Mountains, each tagine is shaped by hand on a potter's wheel and fired in traditional kilns.\n\nThe conical lid design creates a unique steam circulation system that keeps food moist and flavorful during slow cooking. The beautiful hand-painted designs are inspired by traditional Moroccan motifs.`,
    specifications: {
      material: "Natural Clay",
      diameter: "12 inches",
      technique: "Hand-thrown & Painted",
      origin: "Fez Pottery Quarter"
    },
    culturalImpactScore: 3
  },
  {
    id: 8,
    name: "Moroccan Brass Tea Set - Marrakech Souk Collection",
    image: "https://images.unsplash.com/photo-1576963757446-411603808acf",
    imageAlt: "Ornate brass Moroccan tea set with engraved patterns and traditional mint tea glasses",
    price: 165,
    rating: 4.9,
    reviewCount: 41,
    region: "Marrakech",
    craftType: "Metalwork",
    cooperative: "Medina Traditional Crafters",
    artisan: {
      name: "Omar Kettani",
      avatar: "https://images.unsplash.com/photo-1712374309438-bcd1c6a9e40d",
      avatarAlt: "Portrait of Moroccan metalworker engraving intricate patterns on brass teapot"
    },
    culturalContext: "Central to Moroccan hospitality, tea ceremony represents friendship and respect.",
    description: `This exquisite brass tea set embodies the essence of Moroccan hospitality. Handcrafted by master metalworkers in the souks of Marrakech, each piece is meticulously engraved with traditional Islamic geometric patterns that have adorned Moroccan metalwork for centuries.\n\nThe set includes a traditional teapot, sugar bowl, and six authentic tea glasses. The brass is hand-hammered and engraved using techniques passed down through generations of craftsmen.`,
    specifications: {
      material: "Solid Brass",
      pieces: "Teapot, Sugar Bowl, 6 Glasses",
      technique: "Hand-engraved",
      origin: "Marrakech Medina"
    },
    isNew: true,
    culturalImpactScore: 4
  }];


  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = mockProducts?.filter((product) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery?.toLowerCase();
        const searchableText = `${product?.name} ${product?.region} ${product?.craftType} ${product?.cooperative} ${product?.culturalContext}`?.toLowerCase();
        if (!searchableText?.includes(query)) return false;
      }

      // Region filter
      if (filters?.region?.length > 0 && !filters?.region?.includes(product?.region?.toLowerCase()?.replace(/\s+/g, '_'))) {
        return false;
      }

      // Craft type filter
      if (filters?.craftType?.length > 0) {
        const craftTypeKey = product?.craftType?.toLowerCase()?.replace(/\s+/g, '_')?.replace('&', '');
        if (!filters?.craftType?.some((filter) => craftTypeKey?.includes(filter))) {
          return false;
        }
      }

      // Cooperative filter
      if (filters?.cooperative?.length > 0) {
        const cooperativeKey = product?.cooperative?.toLowerCase()?.replace(/\s+/g, '_');
        if (!filters?.cooperative?.includes(cooperativeKey)) {
          return false;
        }
      }

      // Price filter
      if (filters?.priceMin && product?.price < parseFloat(filters?.priceMin)) return false;
      if (filters?.priceMax && product?.price > parseFloat(filters?.priceMax)) return false;

      // Cultural impact filter
      if (filters?.culturalImpact?.length > 0) {
        if (filters?.culturalImpact?.includes('traditional') && product?.culturalImpactScore < 4) return false;
        if (filters?.culturalImpact?.includes('women') && !product?.cooperative?.toLowerCase()?.includes('women')) return false;
        if (filters?.culturalImpact?.includes('fairtrade') && !product?.isFairTrade) return false;
      }

      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'newest':
        filtered?.sort((a, b) => (b?.isNew ? 1 : 0) - (a?.isNew ? 1 : 0));
        break;
      case 'rating':
        filtered?.sort((a, b) => b?.rating - a?.rating);
        break;
      case 'cultural':
        filtered?.sort((a, b) => b?.culturalImpactScore - a?.culturalImpactScore);
        break;
      default: // featured
        filtered?.sort((a, b) => (b?.isFairTrade ? 1 : 0) - (a?.isFairTrade ? 1 : 0));
    }

    return filtered;
  }, [searchQuery, filters, sortBy]);

  // Pagination
  const totalProducts = filteredAndSortedProducts?.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredAndSortedProducts?.slice(startIndex, startIndex + productsPerPage);

  const handleFilterChange = (category, value, checked) => {
    if (category === 'clear') {
      setFilters({
        region: [],
        craftType: [],
        cooperative: [],
        culturalImpact: [],
        priceMin: '',
        priceMax: ''
      });
      setCurrentPage(1);
      return;
    }

    if (category === 'priceMin' || category === 'priceMax') {
      setFilters((prev) => ({
        ...prev,
        [category]: value
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [category]: checked ?
        [...prev?.[category], value] :
        prev?.[category]?.filter((item) => item !== value)
      }));
    }
    setCurrentPage(1);
  };

  const handleSearchSubmit = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleQuickView = (product) => {
    setSelectedProduct(product);
  };

  const handleAddToWishlist = (productId) => {
    setWishlistedItems((prev) =>
    prev?.includes(productId) ?
    prev?.filter((id) => id !== productId) :
    [...prev, productId]
    );
  };

  const handleAddToCart = (productId, quantity) => {
    // Mock add to cart functionality
    console.log(`Added product ${productId} with quantity ${quantity} to cart`);
  };

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <>
      <Helmet>
        <title>Authentic Moroccan Crafts | Rahba Cooperative Products</title>
        <meta name="description" content="Discover authentic handcrafted Moroccan products from traditional cooperatives. Shop rugs, pottery, jewelry, and more while supporting artisan communities." />
        <meta name="keywords" content="Moroccan crafts, handmade products, artisan cooperative, Berber rugs, pottery, jewelry, traditional crafts" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8">

                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-accent">
                  Authentic Moroccan Crafts
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                  Discover handcrafted treasures from traditional cooperatives. Every purchase preserves a tradition and supports artisan communities across Morocco.
                </p>
                
                {/* Search Bar */}
                <SearchBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onSearchSubmit={handleSearchSubmit} />

              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">

                {[
                { icon: 'Package', value: '200+', label: 'Authentic Products' },
                { icon: 'Users', value: '15', label: 'Partner Cooperatives' },
                { icon: 'MapPin', value: '8', label: 'Moroccan Regions' },
                { icon: 'Heart', value: '1000+', label: 'Artisans Supported' }]?.
                map((stat, index) =>
                <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name={stat?.icon} size={24} className="text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{stat?.value}</div>
                    <div className="text-sm text-muted-foreground">{stat?.label}</div>
                  </div>
                )}
              </motion.div>
            </div>
          </section>

          {/* Products Section */}
<section className="py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row gap-8">
      
      {/* ✅ Desktop Filter Sidebar */}
      <div className="hidden lg:block w-80 flex-shrink-0">
        <div className="sticky top-24">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            isOpen={true}
            onClose={() => {}}
          />
        </div>
      </div>

      {/* ✅ Main Content */}
      <div className="flex-1">
        {/* Filters button + Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          {/* ✅ Filters button visible only on mobile */}
          <Button
            variant="outline"
            onClick={() => setIsFilterOpen(true)}
            iconName="Filter"
            iconPosition="left"
            className="lg:hidden bg-primary text-primary-foreground hover:bg-primary/90 w-full justify-center"
          >
            Filters
          </Button>

          <SortControls
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            resultsCount={totalProducts}
            showingCount={Math.min(startIndex + productsPerPage, totalProducts)}
          />
        </div>

        {/* ✅ Products Grid */}
        <ProductGrid
          products={paginatedProducts}
          loading={loading}
          onQuickView={handleQuickView}
          onAddToWishlist={handleAddToWishlist}
          wishlistedItems={wishlistedItems}
          onClearFilters={() => handleFilterChange("clear")}
          viewMode={viewMode}
        />

        {/* ✅ Load More / Pagination */}
        {totalProducts > productsPerPage && (
          <div className="mt-12 text-center">
            {currentPage < totalPages ? (
              <Button
                variant="outline"
                size="lg"
                onClick={handleLoadMore}
                iconName="ChevronDown"
                iconPosition="right"
              >
                Load More Products ({totalProducts - currentPage * productsPerPage} remaining)
              </Button>
            ) : (
              <div className="text-muted-foreground">
                Showing all {totalProducts} products
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </div>

  {/* ✅ Mobile Drawer Filter (موجود برا باش ما يدبّلش في الـPC) */}
  <div className="lg:hidden">
    <FilterSidebar
      filters={filters}
      onFilterChange={handleFilterChange}
      isOpen={isFilterOpen}
      onClose={() => setIsFilterOpen(false)}
    />
  </div>
</section>


          {/* Cultural Impact Section */}
          <section className="py-16 bg-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}>

                <h2 className="text-3xl font-bold text-foreground mb-4 font-accent">
                  Every Purchase Makes a Difference
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                  When you shop with Rahba Cooperative, you're not just buying a product – you're preserving traditional crafts, supporting artisan families, and keeping cultural heritage alive for future generations.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  {[
                  {
                    icon: 'Heart',
                    title: 'Preserve Traditions',
                    description: 'Keep ancient crafting techniques alive through continued practice and knowledge transfer.'
                  },
                  {
                    icon: 'Users',
                    title: 'Support Communities',
                    description: 'Provide fair wages and economic opportunities to rural artisan cooperatives.'
                  },
                  {
                    icon: 'Leaf',
                    title: 'Sustainable Practices',
                    description: 'Promote eco-friendly production methods and responsible sourcing of materials.'
                  }]?.
                  map((impact, index) =>
                  <div key={index} className="p-6">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name={impact?.icon} size={32} className="text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {impact?.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {impact?.description}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Quick View Modal */}
       <QuickViewModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          isWishlisted={
            selectedProduct
              ? wishlistedItems?.includes(selectedProduct?.id)
              : false
          }
        />
      </div>
    </>);

};

export default ProductsPage;