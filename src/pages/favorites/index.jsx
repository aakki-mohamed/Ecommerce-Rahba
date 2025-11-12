import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import Icon from "../../components/AppIcon";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate(); // ✅ استخدام useNavigate بدل window.location

  // 🧠 تحميل المفضلات من localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rahba_favorites")) || [];
    setFavorites(saved);
  }, []);

  // 🗑️ حذف منتج من المفضلة
  const removeFavorite = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    localStorage.setItem("rahba_favorites", JSON.stringify(updated));
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 py-16 mt-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8 flex items-center gap-3 text-center sm:text-left justify-center sm:justify-start">
            <Icon name="Heart" size={28} className="text-red-500" />
            Favorite Products
          </h1>

          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center">
              <Icon
                name="Heart"
                size={72}
                className="text-muted-foreground/30 mb-4"
              />
              <p className="text-muted-foreground text-base sm:text-lg mb-6">
                You don’t have any favorites yet.
              </p>
              <Button
                variant="default"
                size="lg"
                className="mt-2 bg-primary hover:bg-primary/90 px-8 py-3 text-base sm:text-lg"
                onClick={() => navigate("/products")} // ✅ الانتقال بدون refresh
              >
                Browse Products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* 🖼️ صورة المنتج */}
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-56 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                    />

                    {/* 🗑️ زر الحذف */}
                    <button
                      onClick={() => removeFavorite(item.id)}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-red-100 text-red-500 p-2 rounded-full shadow-md transition-all duration-300"
                      title="Remove from favorites"
                    >
                      <Icon name="Trash2" size={16} />
                    </button>
                  </div>

                  {/* 📦 تفاصيل المنتج */}
                  <div className="p-4 flex flex-col justify-between h-48">
                    <div>
                      <h2 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
                        {item.name}
                      </h2>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {item.description || item.culturalContext}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary text-lg sm:text-xl">
                        {item.price} DH
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ShoppingCart"
                        iconPosition="left"
                        className="border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                        onClick={() => {
                          const cart =
                            JSON.parse(localStorage.getItem("rahba_cart")) || [];
                          const exists = cart.find((p) => p.id === item.id);
                          if (!exists) {
                            cart.push(item);
                            localStorage.setItem(
                              "rahba_cart",
                              JSON.stringify(cart)
                            );
                          }
                          navigate("/cart");
                        }}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FavoritesPage;
