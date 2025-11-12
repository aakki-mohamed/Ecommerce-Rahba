import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CooperativeMap = () => {
  const [selectedLocation, setSelectedLocation] = useState(0);

  const cooperativeLocations = [
    {
      id: 1,
      name: 'Marrakech Main Center',
      address: 'Rue de la Kasbah, Medina, Marrakech 40000, Morocco',
      coordinates: { lat: 31.6295, lng: -7.9811 },
      type: 'Headquarters',
      artisans: 45,
      specialties: ['Pottery', 'Textiles', 'Leather Goods'],
      description: 'Our main cooperative center in the heart of Marrakech\'s historic medina, where traditional crafts meet modern commerce.',
      hours: 'Mon-Sat: 9AM-6PM',
      contact: '+212 5 24 38 79 00'
    },
    {
      id: 2,
      name: 'Fez Artisan Workshop',
      address: 'Quartier des Potiers, Fez 30000, Morocco',
      coordinates: { lat: 34.0181, lng: -5.0078 },
      type: 'Workshop',
      artisans: 32,
      specialties: ['Ceramics', 'Metalwork', 'Woodcarving'],
      description: 'Traditional pottery and ceramic workshop preserving centuries-old techniques in the cultural capital of Morocco.',
      hours: 'Mon-Fri: 8AM-5PM',
      contact: '+212 5 35 62 34 56'
    },
    {
      id: 3,
      name: 'Essaouira Coastal Studio',
      address: 'Medina, Essaouira 44000, Morocco',
      coordinates: { lat: 31.5085, lng: -9.7595 },
      type: 'Studio',
      artisans: 28,
      specialties: ['Woodwork', 'Textiles', 'Jewelry'],
      description: 'Coastal cooperative specializing in thuya wood crafts and traditional Berber textiles with ocean-inspired designs.',
      hours: 'Tue-Sun: 10AM-7PM',
      contact: '+212 5 24 47 53 21'
    },
    {
      id: 4,
      name: 'Atlas Mountains Weaving Center',
      address: 'Imlil Valley, High Atlas Mountains, Morocco',
      coordinates: { lat: 31.1364, lng: -7.9203 },
      type: 'Weaving Center',
      artisans: 18,
      specialties: ['Berber Rugs', 'Textiles', 'Traditional Clothing'],
      description: 'Mountain cooperative preserving ancient Berber weaving traditions with natural dyes and traditional looms.',
      hours: 'Mon-Sat: 9AM-4PM',
      contact: '+212 6 78 90 12 34'
    }
  ];

  const currentLocation = cooperativeLocations?.[selectedLocation];

  return (
    <div className="space-y-6">
      {/* Location Selector */}
      <div className="bg-card rounded-lg p-6 gentle-shadow">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={20} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Our Cooperative Locations</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {cooperativeLocations?.map((location, index) => (
            <button
              key={location?.id}
              onClick={() => setSelectedLocation(index)}
              className={`p-3 rounded-lg border text-left transition-all duration-300 ${
                selectedLocation === index
                  ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon 
                  name={location?.type === 'Headquarters' ? 'Building' : location?.type === 'Workshop' ? 'Hammer' : location?.type === 'Studio' ? 'Palette' : 'Home'} 
                  size={16} 
                />
                <span className="text-sm font-medium">{location?.name}</span>
              </div>
              <p className="text-xs text-muted-foreground">{location?.artisans} artisans</p>
            </button>
          ))}
        </div>

        {/* Selected Location Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{currentLocation?.name}</h4>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                <Icon name="MapPin" size={16} />
                <span>{currentLocation?.address}</span>
              </div>
              <p className="text-sm text-foreground mb-4">{currentLocation?.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">Artisans</span>
                </div>
                <p className="text-lg font-semibold text-primary">{currentLocation?.artisans}</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Award" size={16} className="text-secondary" />
                  <span className="text-sm font-medium text-foreground">Specialties</span>
                </div>
                <p className="text-sm text-muted-foreground">{currentLocation?.specialties?.length} crafts</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{currentLocation?.hours}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Phone" size={16} className="text-muted-foreground" />
                <a href={`tel:${currentLocation?.contact}`} className="text-primary hover:text-primary/80">
                  {currentLocation?.contact}
                </a>
              </div>
            </div>

            <div>
              <h5 className="text-sm font-medium text-foreground mb-2">Craft Specialties:</h5>
              <div className="flex flex-wrap gap-2">
                {currentLocation?.specialties?.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="bg-muted/20 rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="300"
              loading="lazy"
              title={currentLocation?.name}
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${currentLocation?.coordinates?.lat},${currentLocation?.coordinates?.lng}&z=14&output=embed`}
              className="border-0"
            />
          </div>
        </div>
      </div>
      {/* Visit Planning */}
      <div className="bg-card rounded-lg p-6 gentle-shadow">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Calendar" size={20} className="text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Plan Your Visit</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Eye" size={18} className="text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Workshop Tours</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              See artisans at work and learn about traditional techniques
            </p>
            <p className="text-xs text-foreground font-medium">Duration: 1-2 hours</p>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Palette" size={18} className="text-secondary" />
              <h4 className="text-sm font-semibold text-foreground">Hands-on Workshops</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Create your own piece under expert guidance
            </p>
            <p className="text-xs text-foreground font-medium">Duration: 2-4 hours</p>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="ShoppingBag" size={18} className="text-accent" />
              <h4 className="text-sm font-semibold text-foreground">Direct Purchase</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Buy directly from artisans at cooperative prices
            </p>
            <p className="text-xs text-foreground font-medium">Best prices guaranteed</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-warning/10 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-warning mb-1">Visit Guidelines</h4>
              <ul className="text-sm text-warning/80 space-y-1">
                <li>• Please book visits 24 hours in advance</li>
                <li>• Photography is welcome with artisan permission</li>
                <li>• Comfortable walking shoes recommended</li>
                <li>• Respect cultural customs and traditions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CooperativeMap;