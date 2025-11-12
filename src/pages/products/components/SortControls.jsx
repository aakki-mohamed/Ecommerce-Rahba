import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortControls = ({ 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange, 
  resultsCount,
  showingCount 
}) => {
  const sortOptions = [
    { value: 'featured', label: 'Featured', icon: 'Star' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'rating', label: 'Highest Rated', icon: 'Heart' },
    { value: 'cultural', label: 'Cultural Significance', icon: 'Award' }
  ];

  const viewModes = [
    { value: 'grid', icon: 'Grid', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-card rounded-lg border border-border">
      {/* 🧾 Results Count */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Icon name="Package" size={16} />
        <span>
          Showing {showingCount} of {resultsCount} authentic handcrafted products
        </span>
      </div>

      {/* ⚙️ Controls */}
      <div className="flex items-center space-x-4">
        {/* Sort Dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="appearance-none bg-background border border-border rounded-md px-4 py-2 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
          <Icon
            name="ChevronDown"
            size={16}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        {/* 🟧 View Mode Toggle */}
        <div className="flex items-center bg-muted rounded-md p-1">
          {viewModes?.map((mode) => (
            <Button
              key={mode?.value}
              variant="ghost"
              size="icon"
              onClick={() => onViewModeChange(mode?.value)}
              className={`transition-colors ${
                viewMode === mode?.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title={mode?.label}
            >
              <Icon name={mode?.icon} size={18} />
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SortControls;
