import React from 'react';
import { Mountain, Map, Calendar, ShoppingBag, Users, BarChart3 } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: 'home' | 'destinations' | 'itinerary' | 'marketplace' | 'guides' | 'analytics') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onSectionChange }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Mountain },
    { id: 'destinations', label: 'Destinations', icon: Map },
    { id: 'itinerary', label: 'Itinerary', icon: Calendar },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'guides', label: 'Guides', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <img
              src="https://im.hunt.in/cg/jhar/About/Tourism/jhar.jpg"
              alt="Jharkhand Tourism Logo"
              className="h-10 w-10 rounded-full object-cover"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            />
            <span className="text-xl font-bold text-emerald-900" style={{ marginTop: '-4px' }}>
              Jharkhand Tourism
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onSectionChange(id as any)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === id
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <select className="px-3 py-1 border border-emerald-200 rounded-md text-sm">
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};