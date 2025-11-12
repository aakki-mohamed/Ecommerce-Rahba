import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { Checkbox } from "../../../components/ui/Checkbox";

const FilterSidebar = ({ filters, onFilterChange, isOpen, onClose }) => {
  const [expandedSections, setExpandedSections] = useState({
    region: true,
    craftType: true,
    price: true,
    cooperative: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev?.[section],
    }));
  };

  const handleFilterChange = (category, value, checked) => {
    onFilterChange(category, value, checked);
  };

  const clearAllFilters = () => {
    onFilterChange("clear", null, null);
  };

  const filterSections = [
    {
      id: "region",
      title: "Region",
      icon: "MapPin",
      options: [
        { value: "marrakech", label: "Marrakech", count: 45 },
        { value: "fez", label: "Fez", count: 32 },
        { value: "casablanca", label: "Casablanca", count: 28 },
        { value: "essaouira", label: "Essaouira", count: 23 },
        { value: "chefchaouen", label: "Chefchaouen", count: 18 },
      ],
    },
    {
      id: "craftType",
      title: "Craft Type",
      icon: "Palette",
      options: [
        { value: "pottery", label: "Pottery & Ceramics", count: 38 },
        { value: "textiles", label: "Textiles & Rugs", count: 42 },
        { value: "metalwork", label: "Metalwork", count: 25 },
        { value: "woodwork", label: "Woodwork", count: 31 },
        { value: "jewelry", label: "Jewelry", count: 29 },
        { value: "leather", label: "Leather Goods", count: 22 },
      ],
    },
  ];

  return (
    <>
      {/* ✅ Overlay للموبايل */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* ✅ Sidebar / Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 bottom-0 w-80 bg-background border-l border-border z-50 shadow-xl
                   lg:relative lg:right-auto lg:w-full lg:shadow-none lg:border-0 lg:bg-transparent"
      >
        <div className="h-full overflow-y-auto p-6">
          {/* ✅ Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">Filters</h3>
            </div>
            <div className="flex items-center space-x-2">
              {/* ✅ Clear All Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear All
              </Button>
              {/* ✅ Close Button (Mobile Only) */}
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={onClose}
                className="lg:hidden"
              />
            </div>
          </div>

          {/* ✅ Price Range */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection("price")}
              className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 flex items-center justify-center text-primary font-semibold">
                  DH
                </div>
                <span className="font-medium text-foreground">Price Range</span>
              </div>
              <Icon
                name={expandedSections?.price ? "ChevronUp" : "ChevronDown"}
                size={16}
                className="text-muted-foreground"
              />
            </button>

            <AnimatePresence>
              {expandedSections?.price && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={filters?.priceMin || ""}
                        onChange={(e) =>
                          handleFilterChange("priceMin", e.target.value)
                        }
                        className="text-sm"
                      />
                      <Input
                        type="number"
                        placeholder="Max"
                        value={filters?.priceMax || ""}
                        onChange={(e) =>
                          handleFilterChange("priceMax", e.target.value)
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground">
                        Quick ranges:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["0-50 DH", "50-100 DH", "100-200 DH", "200+ DH"].map(
                          (range) => (
                            <Button
                              key={range}
                              variant="outline"
                              size="xs"
                              className="text-xs"
                              onClick={() => {
                                const [min, max] = range
                                  .replace(" DH", "")
                                  .split("-");
                                handleFilterChange("priceMin", min);
                                handleFilterChange(
                                  "priceMax",
                                  max === "+" ? "" : max
                                );
                              }}
                            >
                              {range}
                            </Button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ✅ باقي الفلاتر */}
          {filterSections.map((section) => (
            <div key={section.id} className="mb-6">
              <button
                onClick={() => toggleSection(section.id)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Icon name={section.icon} size={18} className="text-primary" />
                  <span className="font-medium text-foreground">
                    {section.title}
                  </span>
                </div>
                <Icon
                  name={
                    expandedSections?.[section.id]
                      ? "ChevronUp"
                      : "ChevronDown"
                  }
                  size={16}
                  className="text-muted-foreground"
                />
              </button>

              <AnimatePresence>
                {expandedSections?.[section.id] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 space-y-3">
                      {section.options.map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center justify-between"
                        >
                          <Checkbox
                            label={option.label}
                            checked={
                              filters?.[section.id]?.includes(option.value) ||
                              false
                            }
                            onChange={(e) =>
                              handleFilterChange(
                                section.id,
                                option.value,
                                e.target.checked
                              )
                            }
                            className="flex-1"
                          />
                          <span className="text-xs text-muted-foreground ml-2">
                            ({option.count})
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default FilterSidebar;
