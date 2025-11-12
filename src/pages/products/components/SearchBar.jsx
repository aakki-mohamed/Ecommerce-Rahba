import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchBar = ({ searchQuery, onSearchChange, onSearchSubmit }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  const searchSuggestions = [
    { type: 'product', text: 'Berber rugs', icon: 'Package' },
    { type: 'product', text: 'Moroccan pottery', icon: 'Package' },
    { type: 'product', text: 'Argan oil products', icon: 'Package' },
    { type: 'region', text: 'Marrakech crafts', icon: 'MapPin' },
    { type: 'region', text: 'Fez ceramics', icon: 'MapPin' },
    { type: 'craft', text: 'Traditional weaving', icon: 'Palette' },
    { type: 'craft', text: 'Metal work', icon: 'Palette' },
    { type: 'cooperative', text: 'Atlas Mountain Weavers', icon: 'Users' }
  ];

  const culturalKeywords = [
    'traditional', 'handmade', 'authentic', 'berber', 'amazigh', 
    'zellige', 'tadelakt', 'babouche', 'kaftan', 'djellaba'
  ];

  useEffect(() => {
    if (searchQuery?.length > 0) {
      const filtered = searchSuggestions?.filter(suggestion =>
        suggestion?.text?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
      setSuggestions(filtered?.slice(0, 6));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleFocus = () => {
    setIsExpanded(true);
    if (searchQuery?.length === 0) {
      setSuggestions(searchSuggestions?.slice(0, 6));
      setShowSuggestions(true);
    }
  };

  const handleBlur = () => {
    setTimeout(() => {
      setIsExpanded(false);
      setShowSuggestions(false);
    }, 200);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion?.text);
    onSearchSubmit(suggestion?.text);
    setShowSuggestions(false);
    inputRef?.current?.blur();
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearchSubmit(searchQuery);
    setShowSuggestions(false);
    inputRef?.current?.blur();
  };

  const clearSearch = () => {
    onSearchChange('');
    inputRef?.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative flex items-center bg-background border-2 rounded-xl transition-all duration-300 ${
          isExpanded ? 'border-primary shadow-lg' : 'border-border hover:border-primary/50'
        }`}>
          {/* Search Icon */}
          <div className="pl-4 pr-2">
            <Icon name="Search" size={20} className="text-muted-foreground" />
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Search for authentic Moroccan crafts, artisans, or regions..."
            className="flex-1 py-3 px-2 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none"
          />

          {/* Clear Button */}
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="mr-2 text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
            </Button>
          )}

          {/* Search Button */}
          <Button
            type="submit"
            variant="default"
            size="sm"
            className="mr-2 bg-primary hover:bg-primary/90"
          >
            <Icon name="Search" size={16} />
          </Button>
        </div>

        {/* Cultural Keywords */}
        <div className="mt-3 flex flex-wrap gap-2">
          {culturalKeywords?.slice(0, 5)?.map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => {
                onSearchChange(keyword);
                onSearchSubmit(keyword);
              }}
              className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
            >
              {keyword}
            </button>
          ))}
        </div>
      </form>
      {/* Search Suggestions */}
      <AnimatePresence>
        {showSuggestions && suggestions?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden"
          >
            <div className="p-2">
              <div className="text-xs text-muted-foreground px-3 py-2 font-medium">
                {searchQuery ? 'Suggestions' : 'Popular Searches'}
              </div>
              {suggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors"
                >
                  <Icon 
                    name={suggestion?.icon} 
                    size={16} 
                    className="text-primary flex-shrink-0" 
                  />
                  <span className="text-foreground">{suggestion?.text}</span>
                  <span className="text-xs text-muted-foreground capitalize ml-auto">
                    {suggestion?.type}
                  </span>
                </button>
              ))}
            </div>
            
            {/* Cultural Context Footer */}
            <div className="border-t border-border p-3 bg-primary/5">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="Info" size={14} className="text-primary" />
                <span>
                  Discover authentic Moroccan crafts with cultural stories behind each piece
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;