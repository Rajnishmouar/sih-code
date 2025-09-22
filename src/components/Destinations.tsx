import React, { useState } from 'react';
import { MapPin, Star, Camera, Navigation, Heart, ArrowRight } from 'lucide-react';

export const Destinations: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const categories = [
    { id: 'all', label: 'All Destinations' },
    { id: 'waterfalls', label: 'Waterfalls' },
    { id: 'heritage', label: 'Heritage Sites' },
    { id: 'wildlife', label: 'Wildlife' },
    { id: 'tribal', label: 'Tribal Culture' },
  ];

  const destinations = [
    {
      id: 1,
      name: 'Hundru Falls',
      category: 'waterfalls',
      location: 'Ranchi',
      rating: 4.6,
      image: 'https://media-cdn.tripadvisor.com/media/photo-s/13/40/03/f8/hudru-a-falls-to-visit.jpg',
      description: 'Spectacular 98-meter high waterfall surrounded by dense forests',
      highlights: ['Photography', 'Trekking', 'Picnic Spot'],
      bestTime: 'June - October',
      distance: '45 km from Ranchi',
    },
    {
      id: 2,
      name: 'Betla National Park',
      category: 'wildlife',
      location: 'Latehar',
      rating: 4.4,
      image: 'https://i0.wp.com/wordzz.com/wp-content/uploads/2023/04/Betla-National-Park-Elephant.jpeg?resize=1536%2C975&ssl=1',
      description: 'Home to tigers, elephants, and diverse wildlife species',
      highlights: ['Safari', 'Wildlife Photography', 'Bird Watching'],
      bestTime: 'October - April',
      distance: '150 km from Ranchi',
    },
    {
      id: 3,
      name: 'Netarhat',
      category: 'heritage',
      location: 'Latehar',
      rating: 4.7,
      image: 'https://curlytales.com/wp-content/uploads/2022/06/6137c12c-d187-4124-af98-6b52afd30bdc-2-1170x658.jpg',
      description: 'Queen of Chotanagpur with stunning sunrise and sunset views',
      highlights: ['Sunrise Point', 'Hill Station', 'Colonial Architecture'],
      bestTime: 'October - March',
      distance: '156 km from Ranchi',
    },
    {
      id: 4,
      name: 'Deoghar Temple',
      category: 'heritage',
      location: 'Deoghar',
      rating: 4.8,
      image: 'https://assets.telegraphindia.com/telegraph/2021/Oct/1633610782_untitled-design-2021-10-07t181612-780.jpg',
      description: 'Sacred Baba Baidyanath Jyotirlinga temple complex',
      highlights: ['Spiritual Experience', 'Architecture', 'Festivals'],
      bestTime: 'October - March',
      distance: '250 km from Ranchi',
    },
    {
      id: 5,
      name: 'Tribal Villages',
      category: 'tribal',
      location: 'Various',
      rating: 4.5,
      image: 'https://www.keralatourism.org/images/enchanting_kerala/large/en_ooru_tribal_heritage_village20221206093016_1251_1.jpg',
      description: 'Experience authentic tribal culture and traditional lifestyle',
      highlights: ['Cultural Immersion', 'Handicrafts', 'Folk Dance'],
      bestTime: 'Year Round',
      distance: 'Multiple Locations',
    },
    {
      id: 6,
      name: 'Patratu Valley',
      category: 'waterfalls',
      location: 'Ramgarh',
      rating: 4.3,
      image: 'https://media-cdn.tripadvisor.com/media/photo-s/1a/4a/98/b0/patratu-valley.jpg',
      description: 'Scenic valley with reservoir and adventure activities',
      highlights: ['Boating', 'Water Sports', 'Valley Views'],
      bestTime: 'October - May',
      distance: '40 km from Ranchi',
    },
  ];

  const filteredDestinations = selectedCategory === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === selectedCategory);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const handleExplore = (destinationName: string) => {
    const query = encodeURIComponent(destinationName + " Jharkhand");
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
  };

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Jharkhand's Treasures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover breathtaking destinations that showcase the natural beauty and rich cultural heritage of Jharkhand
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map(destination => (
            <div key={destination.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleFavorite(destination.id)}
                    className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                      favorites.includes(destination.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${favorites.includes(destination.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <MapPin className="h-4 w-4 text-white" />
                      <span className="text-white text-sm">{destination.location}</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm">{destination.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{destination.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Navigation className="h-4 w-4" />
                    <span>{destination.distance}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {destination.highlights.map((highlight, index) => (
                      <span key={index} className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Best Time</p>
                    <p className="font-medium text-gray-900">{destination.bestTime}</p>
                  </div>
                  <button
                    className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200"
                    onClick={() => handleExplore(destination.name)}
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-emerald-600 to-orange-500 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Plan Your Adventure?</h3>
            <p className="text-xl mb-6 opacity-90">
              Let our AI create a personalized itinerary just for you
            </p>
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200">
              Start Planning Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};