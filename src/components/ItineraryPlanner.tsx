import React, { useState, useRef } from 'react';
import { Calendar, Clock, MapPin, Users, DollarSign, Sparkles, Download } from 'lucide-react';

export const ItineraryPlanner: React.FC = () => {
  const [formData, setFormData] = useState({
    duration: '3-5',
    budget: 'medium',
    interests: [] as string[],
    groupSize: '2-4',
    startDate: '',
    accommodation: 'hotel',
  });

  const [generatedItinerary, setGeneratedItinerary] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const interests = [
    'Wildlife & Nature', 'Cultural Heritage', 'Adventure Sports', 'Tribal Culture',
    'Photography', 'Waterfalls', 'Temples & Spirituality', 'Local Cuisine'
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateItinerary = () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setGeneratedItinerary({
        title: `${formData.duration} Days Jharkhand Adventure`,
        totalCost: formData.budget === 'low' ? '₹15,000' : formData.budget === 'medium' ? '₹25,000' : '₹40,000',
        days: [
          {
            day: 1,
            title: 'Arrival & Ranchi Exploration',
            locations: ['Ranchi Airport', 'Rock Garden', 'Jagannath Temple'],
            activities: ['City tour', 'Local cuisine tasting', 'Cultural orientation'],
            accommodation: 'Hotel Radisson Blu, Ranchi',
            meals: ['Welcome lunch', 'Traditional dinner'],
            transport: 'Private cab pickup from airport',
          },
          {
            day: 2,
            title: 'Hundru Falls Adventure',
            locations: ['Hundru Falls', 'Jonha Falls'],
            activities: ['Waterfall trekking', 'Photography', 'Picnic lunch'],
            accommodation: 'Hotel Radisson Blu, Ranchi',
            meals: ['Packed breakfast', 'Picnic lunch', 'Hotel dinner'],
            transport: 'AC coach for group travel',
          },
          {
            day: 3,
            title: 'Netarhat Hill Station',
            locations: ['Netarhat', 'Sunrise Point', 'Lodh Falls'],
            activities: ['Sunrise viewing', 'Hill station exploration', 'Local market visit'],
            accommodation: 'Netarhat Tourist Lodge',
            meals: ['Early breakfast', 'Local specialties lunch', 'Campfire dinner'],
            transport: 'Mountain road journey',
          },
        ]
      });
      setIsGenerating(false);
    }, 2000);
  };

  // Ref for the planning form section
  const formSectionRef = useRef<HTMLDivElement>(null);

  // Scroll to planning form when "Start Your Journey" is clicked
  const handleStartJourney = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <button
            className="px-10 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-2xl shadow-xl hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 text-lg"
            onClick={handleStartJourney}
          >
            Start Your Journey
          </button>
        </div>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-10 w-10 text-yellow-500" />
            AI Trip Planner
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let our intelligent system create a personalized itinerary based on your preferences, budget, and interests
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12" ref={formSectionRef}>
          {/* Planning Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Plan Your Journey</h3>
            <div className="space-y-6">
              {/* Duration */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>Trip Duration</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['1-2', '3-5', '6-8'].map(duration => (
                    <button
                      key={duration}
                      onClick={() => setFormData(prev => ({ ...prev, duration }))}
                      className={`py-3 px-4 rounded-lg border-2 transition-all duration-200 ${
                        formData.duration === duration
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      {duration} Days
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <DollarSign className="h-4 w-4" />
                  <span>Budget Range</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'low', label: 'Budget', desc: '₹10-20K' },
                    { id: 'medium', label: 'Standard', desc: '₹20-35K' },
                    { id: 'high', label: 'Luxury', desc: '₹35K+' }
                  ].map(budget => (
                    <button
                      key={budget.id}
                      onClick={() => setFormData(prev => ({ ...prev, budget: budget.id }))}
                      className={`py-3 px-4 rounded-lg border-2 text-center transition-all duration-200 ${
                        formData.budget === budget.id
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="font-medium">{budget.label}</div>
                      <div className="text-xs text-gray-500">{budget.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Group Size */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Users className="h-4 w-4" />
                  <span>Group Size</span>
                </label>
                <select 
                  value={formData.groupSize}
                  onChange={(e) => setFormData(prev => ({ ...prev, groupSize: e.target.value }))}
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="1">Solo Traveler</option>
                  <option value="2-4">Small Group (2-4)</option>
                  <option value="5-8">Medium Group (5-8)</option>
                  <option value="9+">Large Group (9+)</option>
                </select>
              </div>

              {/* Interests */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Your Interests (Select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map(interest => (
                    <button
                      key={interest}
                      onClick={() => handleInterestToggle(interest)}
                      className={`py-2 px-3 text-sm rounded-lg border-2 transition-all duration-200 ${
                        formData.interests.includes(interest)
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Preferred Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <button
                onClick={generateItinerary}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-emerald-600 to-orange-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-emerald-700 hover:to-orange-600 transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Generating Your Perfect Trip...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>Generate AI Itinerary</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Generated Itinerary */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            {generatedItinerary ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900">{generatedItinerary.title}</h3>
                  <button className="flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-200 transition-colors duration-200">
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="mb-6 p-4 bg-gradient-to-r from-emerald-50 to-orange-50 rounded-lg">
                  <p className="text-lg font-semibold text-gray-900">
                    Estimated Total Cost: {generatedItinerary.totalCost}
                  </p>
                  <p className="text-sm text-gray-600">Per person, including accommodation, meals, and activities</p>
                </div>

                <div className="space-y-6">
                  {generatedItinerary.days.map((day: any) => (
                    <div key={day.day} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-semibold">
                          {day.day}
                        </div>
                        <h4 className="text-xl font-semibold text-gray-900">{day.title}</h4>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Locations
                          </h5>
                          <ul className="text-gray-600 space-y-1">
                            {day.locations.map((location: string, index: number) => (
                              <li key={index}>• {location}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h5 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            Activities
                          </h5>
                          <ul className="text-gray-600 space-y-1">
                            {day.activities.map((activity: string, index: number) => (
                              <li key={index}>• {activity}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-2">
                          <h5 className="font-medium text-gray-700 mb-2">Accommodation & Meals</h5>
                          <p className="text-gray-600">
                            <span className="font-medium">Stay:</span> {day.accommodation}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-medium">Meals:</span> {day.meals.join(', ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors duration-200">
                    Book This Itinerary
                  </button>
                  <button className="flex-1 border border-emerald-600 text-emerald-600 py-3 px-6 rounded-lg hover:bg-emerald-50 transition-colors duration-200">
                    Customize Further
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">AI-Generated Itinerary</h3>
                <p className="text-gray-500">
                  Fill out your preferences and let our AI create the perfect Jharkhand adventure for you
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};