import React, { useState } from 'react';
import { Users, Star, Shield, MapPin, Calendar, Phone, Globe, Award } from 'lucide-react';

export const GuideServices: React.FC = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<any>(null);

  const specialties = [
    { id: 'all', label: 'All Guides' },
    { id: 'adventure', label: 'Adventure Tours' },
    { id: 'cultural', label: 'Cultural Heritage' },
    { id: 'wildlife', label: 'Wildlife Safari' },
    { id: 'photography', label: 'Photography Tours' },
  ];

  const guides = [
    {
      id: 1,
      name: 'Rajesh Kumar Singh',
      specialty: 'adventure',
      rating: 4.9,
      reviews: 127,
      experience: '8 years',
      languages: ['Hindi', 'English', 'Santhali'],
      location: 'Ranchi',
      price: '₹2,500/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Certified adventure guide specializing in trekking, waterfall exploration, and rock climbing',
      certifications: ['Adventure Tourism Certified', 'First Aid Trained', 'Wildlife Safety'],
      specialAreas: ['Hundru Falls', 'Netarhat Hills', 'Betla National Park'],
      availability: 'Available',
      totalTrips: 340,
      verified: true,
    },
    {
      id: 2,
      name: 'Sunita Munda',
      specialty: 'cultural',
      rating: 4.8,
      reviews: 89,
      experience: '6 years',
      languages: ['Hindi', 'English', 'Mundari', 'Ho'],
      location: 'Khunti',
      price: '₹2,000/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Cultural heritage expert with deep knowledge of tribal traditions and local history',
      certifications: ['Cultural Heritage Guide', 'Tribal Art Specialist', 'Language Interpreter'],
      specialAreas: ['Tribal Villages', 'Cultural Sites', 'Handicraft Centers'],
      availability: 'Available',
      totalTrips: 256,
      verified: true,
    },
    {
      id: 3,
      name: 'Amit Oraon',
      specialty: 'wildlife',
      rating: 4.7,
      reviews: 145,
      experience: '10 years',
      languages: ['Hindi', 'English', 'Kurukh'],
      location: 'Latehar',
      price: '₹3,000/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Wildlife conservation expert and safari guide with extensive knowledge of local fauna',
      certifications: ['Wildlife Guide License', 'Conservation Training', 'Bird Watching Expert'],
      specialAreas: ['Betla National Park', 'Hazaribagh Wildlife Sanctuary', 'Bird Watching Sites'],
      availability: 'Booked until Dec 15',
      totalTrips: 478,
      verified: true,
    },
    {
      id: 4,
      name: 'Priya Tete',
      specialty: 'photography',
      rating: 4.9,
      reviews: 76,
      experience: '4 years',
      languages: ['Hindi', 'English', 'Ho'],
      location: 'Jamshedpur',
      price: '₹2,800/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Professional photographer and guide specializing in landscape and cultural photography',
      certifications: ['Photography Guide', 'Technical Equipment Expert', 'Digital Processing'],
      specialAreas: ['Scenic Locations', 'Cultural Events', 'Wildlife Photography'],
      availability: 'Available',
      totalTrips: 198,
      verified: true,
    },
    {
      id: 5,
      name: 'Deepak Mahato',
      specialty: 'adventure',
      rating: 4.6,
      reviews: 112,
      experience: '7 years',
      languages: ['Hindi', 'English', 'Bengali'],
      location: 'Deoghar',
      price: '₹2,200/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Mountain guide and spiritual tour expert covering religious and adventure sites',
      certifications: ['Mountain Guide', 'Spiritual Tourism', 'Emergency Response'],
      specialAreas: ['Baba Baidyanath Temple', 'Trekking Routes', 'Pilgrimage Sites'],
      availability: 'Available',
      totalTrips: 287,
      verified: true,
    },
    {
      id: 6,
      name: 'Lakshmi Soren',
      specialty: 'cultural',
      rating: 4.8,
      reviews: 134,
      experience: '9 years',
      languages: ['Hindi', 'English', 'Santhali', 'Bengali'],
      location: 'Dumka',
      price: '₹2,400/day',
      image: 'https://images.pexels.com/photos/1434819/pexels-photo-1434819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Tribal culture specialist and traditional arts expert with storytelling expertise',
      certifications: ['Cultural Ambassador', 'Traditional Arts', 'Community Liaison'],
      specialAreas: ['Santhal Villages', 'Folk Traditions', 'Craft Workshops'],
      availability: 'Available',
      totalTrips: 367,
      verified: true,
    },
  ];

  const filteredGuides = selectedSpecialty === 'all' 
    ? guides 
    : guides.filter(guide => guide.specialty === selectedSpecialty);

  const handleBookGuide = (guide: any) => {
    setSelectedGuide(guide);
    setShowBookingModal(true);
  };

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Shield className="h-10 w-10 text-blue-600" />
            Verified Local Guides
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with certified local guides who bring authentic insights and ensure safe, memorable experiences
          </p>
        </div>

        {/* Specialty Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {specialties.map(specialty => (
            <button
              key={specialty.id}
              onClick={() => setSelectedSpecialty(specialty.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedSpecialty === specialty.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 shadow-md'
              }`}
            >
              {specialty.label}
            </button>
          ))}
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGuides.map(guide => (
            <div key={guide.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
              <div className="relative p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="relative">
                    <img 
                      src={guide.image} 
                      alt={guide.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    {guide.verified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{guide.name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-medium text-gray-900">{guide.rating}</span>
                      <span className="text-gray-500 text-sm">({guide.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{guide.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="h-4 w-4" />
                        <span>{guide.experience}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{guide.description}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      {guide.languages.map((language, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Specializes in</h4>
                    <div className="flex flex-wrap gap-2">
                      {guide.specialAreas.slice(0, 2).map((area, index) => (
                        <span key={index} className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-md">
                          {area}
                        </span>
                      ))}
                      {guide.specialAreas.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                          +{guide.specialAreas.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-gray-600">Total Trips:</span>
                      <span className="font-medium text-gray-900 ml-1">{guide.totalTrips}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{guide.price}</div>
                      <div className={`text-xs ${guide.availability === 'Available' ? 'text-green-600' : 'text-orange-600'}`}>
                        {guide.availability}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleBookGuide(guide)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!guide.availability.includes('Available')}
                  >
                    {guide.availability.includes('Available') ? 'Book Guide' : 'View Availability'}
                  </button>
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                    Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        {showBookingModal && selectedGuide && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-gray-900">Book {selectedGuide.name}</h3>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Half Day (4 hours)</option>
                    <option>Full Day (8 hours)</option>
                    <option>2 Days</option>
                    <option>3 Days</option>
                    <option>Custom Duration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Group Size</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="15" 
                    placeholder="Number of people"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requirements</label>
                  <textarea 
                    rows={3}
                    placeholder="Any specific needs or requests..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Estimated Total:</span>
                    <span className="text-xl font-bold text-blue-600">{selectedGuide.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Final price may vary based on duration and group size</p>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guide Registration CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Become a Certified Guide</h3>
          <p className="text-xl mb-6 opacity-90">
            Join our platform and share your local expertise with travelers from around the world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200">
              Apply as Guide
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-xl border-2 border-white/30 hover:bg-white/30 transition-colors duration-200">
              Certification Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};