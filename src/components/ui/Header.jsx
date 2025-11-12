import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: "Home", path: "/homepage", icon: "Home" },
    { name: "Products", path: "/products", icon: "Package" },
    { name: "About", path: "/about", icon: "Info" },
    { name: "Contact", path: "/contact", icon: "MessageCircle" },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-warm border-b border-border">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo Section */}
          <Link
            to="/homepage"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-semibold text-foreground font-accent">
                Rahba Cooperative
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">
                Preserving Traditions
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ease-organic hover:bg-muted ${
                  isActivePath(item.path)
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary"
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Icon name={item.icon} size={16} />
                  <span>{item.name}</span>
                </span>
                {isActivePath(item.path) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary transform scale-x-100 transition-transform duration-300" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Wishlist */}
            <Link
              to="/favorites"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground px-3 py-2 rounded-md transition-colors"
            >
              <Icon name="Heart" size={16} />
              <span>Wishlist</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground px-3 py-2 rounded-md transition-colors"
            >
              <Icon name="ShoppingCart" size={16} />
              <span>Cart</span>
            </Link>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* ✅ Favorite Icon for Mobile */}
            <Link to="/favorites" className="text-muted-foreground hover:text-primary">
              <Icon name="Heart" size={20} />
            </Link>

            {/* ✅ Active Cart Icon for Mobile */}
            <Link to="/cart" className="text-muted-foreground hover:text-primary">
              <Icon name="ShoppingCart" size={20} />
            </Link>

            {/* Toggle Menu */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              iconName={isMobileMenuOpen ? "X" : "Menu"}
              className="text-foreground"
            />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActivePath(item.path)
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  }`}
                >
                  <Icon name={item.icon} size={18} />
                  <span>{item.name}</span>
                  {isActivePath(item.path) && (
                    <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
                  )}
                </Link>
              ))}

              {/* Mobile Actions */}
              <div className="pt-4 mt-4 border-t border-border space-y-2">
                <Link
                  to="/favorites"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 w-full text-muted-foreground hover:text-foreground px-3 py-3 rounded-md"
                >
                  <Icon name="Heart" size={18} />
                  <span>Wishlist</span>
                </Link>

                <Link
                  to="/cart"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 w-full text-muted-foreground hover:text-foreground px-3 py-3 rounded-md"
                >
                  <Icon name="ShoppingCart" size={18} />
                  <span>Cart</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
