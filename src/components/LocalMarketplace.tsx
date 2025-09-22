import React, { useState } from 'react';
import { ShoppingBag, Star, Heart, Filter, Search, Home, Palette, Users } from 'lucide-react';

export const LocalMarketplace: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [wishlist, setWishlist] = useState<number[]>([]);

  const categories = [
    { id: 'all', label: 'All Products', icon: ShoppingBag },
    { id: 'handicrafts', label: 'Handicrafts', icon: Palette },
    { id: 'homestays', label: 'Homestays', icon: Home },
    { id: 'experiences', label: 'Experiences', icon: Users },
  ];

  const products = [
    {
      id: 1,
      category: 'handicrafts',
      name: 'Traditional Dokra Art',
      price: '₹2,500',
      originalPrice: '₹3,000',
      seller: 'Tribal Artisans Collective',
      rating: 4.8,
      reviews: 67,
      image: 'https://m.media-amazon.com/images/I/410FpqNaNSL.jpg',
      description: 'Handcrafted bronze figurines using traditional lost-wax casting technique',
      location: 'Khunti District',
      verified: true,
    },
    {
      id: 2,
      category: 'homestays',
      name: 'Heritage Tribal Homestay',
      price: '₹1,800/night',
      originalPrice: '₹2,200',
      seller: 'Sana Tribal Family',
      rating: 4.9,
      reviews: 43,
      image: 'https://imgs.search.brave.com/MeVpih9CeDc5vcomgF5TmuZlaXnR2H8rEzY6F1_8BTc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aG9tZXN0YXlzb2Zp/bmRpYS5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjIvMDgv/RW50cmFuY2UtS3V0/Y2gtSGVyaXRhZ2Ut/SG9tZXN0YXktRGV2/cHVyLmpwZw',
      description: 'Authentic tribal living experience with traditional meals and cultural activities',
      location: 'Gumla District',
      verified: true,
    },
    {
      id: 3,
      category: 'handicrafts',
      name: 'Bamboo Craft Collection',
      price: '₹850',
      originalPrice: '₹1,200',
      seller: 'Eco Craft Jharkhand',
      rating: 4.6,
      reviews: 89,
      image: 'https://media.istockphoto.com/id/1093590956/photo/balinese-handmade-rattan-eco-bags.jpg?s=612x612&w=0&k=20&c=LcnKojFDIIrRF29kWdPMGDz1DNxtVUP7V2fk2V6qiV8=',
      description: 'Sustainable bamboo products including baskets, decorative items, and utility items',
      location: 'Ranchi District',
      verified: true,
    },
    {
      id: 4,
      category: 'experiences',
      name: 'Tribal Dance & Music Experience',
      price: '₹1,200/person',
      originalPrice: '₹1,500',
      seller: 'Jharkhand Cultural Society',
      rating: 4.7,
      reviews: 124,
      image: 'https://imgs.search.brave.com/1_9oRiP0USWoVPKLxXY5pX90OxOrzJIbIXKMBMkSSG8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE5/OTU5NDc1Mi9waG90/by9zdHVkZW50cy1w/ZXJmb3JtJUMyJUEw/amhhcmtoYW5kLWZv/bGstZGFuY2UtZHVy/aW5nLXRoZS0xMnRo/LXRyaWJhbC15b3V0/aC1leGNoYW5nZS1w/cm9ncmFtbWUtYXQt/YS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9SzNKSGFLQUJq/NUVyQkVOOENqZnMy/QjR0QVdkcUxfSFIy/anozN3hyNXpVcz0',
      description: 'Interactive session with traditional Santhali, Munda, and Oraon performances',
      location: 'Multiple Villages',
      verified: true,
    },
    {
      id: 5,
      category: 'handicrafts',
      name: 'Handwoven Silk Sarees',
      price: '₹4,500',
      originalPrice: '₹5,500',
      seller: 'Tussar Silk Weavers',
      rating: 4.9,
      reviews: 56,
      image: 'https://rmkv.com/cdn/shop/articles/Which_type_of_silk_saree_is_best_RmKV_a7f631ab-d3d1-4936-89e3-c874376d192d_1100x.png?v=1732872665',
      description: 'Premium Tussar silk sarees with traditional tribal motifs and natural dyes',
      location: 'Seraikela District',
      verified: true,
    },
    {
      id: 6,
      category: 'homestays',
      name: 'Waterfall View Eco-Lodge',
      price: '₹2,200/night',
      originalPrice: '₹2,800',
      seller: 'Green Valley Hospitality',
      rating: 4.8,
      reviews: 78,
      image: 'https://greenglobaltravel.com/wp-content/uploads/Lapa-Rios-Eco-Lodge-Costa-Rica-e1515778875721.jpg',
      description: 'Sustainable accommodation near Hundru Falls with organic meals and nature walks',
      location: 'Near Hundru Falls',
      verified: true,
    },
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Local Marketplace
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Support local artisans and communities while discovering authentic Jharkhand products and experiences
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex flex-wrap gap-4">
            {categories.map(category => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-orange-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-orange-50 hover:text-orange-600 shadow-md'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products, experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  {product.verified && (
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      ✓ Verified
                    </div>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                      wishlist.includes(product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-600">{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-sm text-gray-500 line-through">{product.originalPrice}</p>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-gray-900">{product.rating}</span>
                    <span className="text-gray-500 text-sm">({product.reviews})</span>
                  </div>
                  <span className="text-sm text-gray-500">{product.location}</span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Seller:</span> {product.seller}
                  </p>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-medium">
                    {product.category === 'homestays' ? 'Book Now' : 'Add to Cart'}
                  </button>
                  <button className="px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support Local Community CTA */}
        <div className="mt-16 bg-gradient-to-r from-orange-600 to-red-500 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Support Local Communities</h3>
          <p className="text-xl mb-6 opacity-90">
            Every purchase directly supports tribal artisans and local families in Jharkhand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200">
              Become a Seller
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-xl border-2 border-white/30 hover:bg-white/30 transition-colors duration-200">
              Learn About Impact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};