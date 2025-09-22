import React, { useRef, useState } from 'react';
import { MapPin, Star, Users, Compass } from 'lucide-react';

export const Hero: React.FC = () => {
  const highlights = [
    { icon: MapPin, label: '50+ Destinations', value: 'Curated Locations' },
    { icon: Star, label: '4.8/5 Rating', value: 'Tourist Satisfaction' },
    { icon: Users, label: '1000+ Guides', value: 'Verified Locals' },
    { icon: Compass, label: 'AI-Powered', value: 'Smart Planning' },
  ];

  // Add an array of hero images
  const heroImages = [
    'https://s7ap1.scene7.com/is/image/incredibleindia/lodh-waterfalls-ranchi-jharkhand-2-attr-hero?qlt=82&ts=1727010885589',
    'https://imgs.search.brave.com/eN33RnhO17OboDp-rE8B6MqMI9LEieAaGxwmCkMuVB0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bXl0b3VycGxhbnMu/Y29tL3N0b3JhZ2Uv/YmxvZ3MvMDgwNjIz/MDUxNzIxLWJlc3Qt/cGxhY2UtdG8tdmlz/aXQtaW4tamhhcmto/YW5kLmpwZw',
    'https://imgs.search.brave.com/l-GlMqSLlvdJJ-GjWp2MwqlnYQUrJwP_8VcohrvDpoI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9iZWhp/bmRldmVyeXRlbXBs/ZS5vcmcvd3AtY29u/dGVudC91cGxvYWRz/LzIwMjAvMDkvRGVv/Z2hhci1CYWlkeWFu/YXRoLVRlbXBsZS5q/cGVn',
    'https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/jharkhand-famous-for.jpg',
    'https://vushii.com/uploads/1786655367_Lawalong%20Wildlife%20Sanctuary.jpg'
  ];

  // Track active image for indicator
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Listen to scroll and update indicator
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const width = scrollRef.current.offsetWidth;
    const idx = Math.round(scrollLeft / width);
    setActiveIdx(idx);
  };

  // Drag support for desktop
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  const handleMouseDown = (e: React.MouseEvent) => {
    isDown = true;
    startX = e.pageX - (scrollRef.current?.offsetLeft || 0);
    scrollLeft = scrollRef.current?.scrollLeft || 0;
    document.body.style.cursor = 'grabbing';
  };
  const handleMouseUp = () => {
    isDown = false;
    document.body.style.cursor = '';
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX);
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  // Ref for the statistics section
  const statsRef = useRef<HTMLDivElement>(null);

  // Scroll to statistics section when "Start Your Journey" is clicked
  const handleStartJourney = () => {
    statsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Scrollable images */}
        <div className="absolute inset-0 w-full h-full">
          <div
            ref={scrollRef}
            className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
            }}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {heroImages.map((img, idx) => (
              <div
                key={idx}
                className="min-w-full h-full snap-center relative select-none"
                style={{
                  backgroundImage: `url('${img}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  userSelect: 'none',
                }}
              >
                {/* Remove the gradient overlay for clear images */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 to-orange-900/60" /> */}
              </div>
            ))}
          </div>
          {/* Hide scrollbar for all browsers */}
          <style>{`
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          {/* Scroll indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {heroImages.map((_, idx) => (
              <span
                key={idx}
                className={`w-3 h-3 rounded-full mx-1 border border-white transition-all duration-200 ${
                  activeIdx === idx ? 'bg-orange-400 scale-125' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover
            <span className="block text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">
              Jharkhand
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed text-gray-100">
            Experience the untamed beauty of India's tribal heartland through AI-powered personalized journeys
          </p>
          <div className="flex justify-center">
            <button
              className="px-10 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-2xl shadow-xl hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 text-lg"
              onClick={handleStartJourney}
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div ref={statsRef} className="relative -mt-20 z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {highlights.map(({ icon: Icon, label, value }, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{label}</h3>
                  <p className="text-gray-600 text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Preview */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Gateway to Jharkhand's Wonders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From pristine waterfalls to rich tribal heritage, discover everything Jharkhand has to offer with our AI-powered platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'AI Trip Planner',
                description: 'Get personalized itineraries based on your interests, time, and budget',
                image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=600',
              },
              {
                title: 'Local Community',
                description: 'Connect with verified local guides and authentic tribal experiences',
                image: 'https://t4.ftcdn.net/jpg/06/00/69/65/360_F_600696590_3mRraYk3V7ILZTql6kaOf9Ci7UTcUsUH.jpg',
              },
              {
                title: 'Cultural Marketplace',
                description: 'Shop authentic tribal handicrafts and support local artisans',
                image: 'https://imgs.search.brave.com/kLs49TSPwuHQVWGPZadXautLsdNVzawyFcEU29hiiyA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9yYW5j/aGktamhhcmtoYW5k/LWluZGlhLW1heS1w/b3J0ZXJzLWNhcnJ5/LXRvdXJpc3Qtc2Vh/dGVkLXNlZGFuLWNo/YWlyLWhpbGx5LWFy/ZWEtdG8tYW5jaWVu/dC10ZW1wbGUtcGFy/ZXNobmF0LXBhcmVz/aG5hdGgtMTI4Njc1/MTM3LmpwZw',
              },
            ].map((feature, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6 h-64">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};