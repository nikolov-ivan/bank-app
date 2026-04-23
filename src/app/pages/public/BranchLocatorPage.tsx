import { useState } from 'react';
import { MapPin, Phone, Clock, Search } from 'lucide-react';

export default function BranchLocatorPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const branches = [
    { id: 1, name: 'Downtown Branch', type: 'branch', address: '123 Main St, New York, NY 10001', phone: '555-0101', hours: 'Mon-Fri: 9AM-5PM' },
    { id: 2, name: 'Uptown ATM', type: 'atm', address: '456 Park Ave, New York, NY 10002', phone: null, hours: '24/7' },
    { id: 3, name: 'Midtown Branch', type: 'branch', address: '789 Broadway, New York, NY 10003', phone: '555-0102', hours: 'Mon-Fri: 9AM-6PM' },
    { id: 4, name: 'Brooklyn Branch', type: 'branch', address: '321 Atlantic Ave, Brooklyn, NY 11201', phone: '555-0103', hours: 'Mon-Sat: 9AM-5PM' },
    { id: 5, name: 'Queens ATM', type: 'atm', address: '654 Queens Blvd, Queens, NY 11372', phone: null, hours: '24/7' },
    { id: 6, name: 'Bronx Branch', type: 'branch', address: '987 Grand Concourse, Bronx, NY 10451', phone: '555-0104', hours: 'Mon-Fri: 9AM-5PM' },
  ];

  const filteredBranches = branches.filter(branch => {
    const matchesSearch = branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         branch.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || branch.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container mx-auto px-4 py-12" data-testid="branch-locator-page">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl mb-4 text-center" data-testid="branch-title">
          Find a Branch or ATM
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Locate our nearest branch or ATM in your area
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by location, address, or zip code"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded"
                data-testid="branch-search-input"
              />
            </div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="location-type"
                  value="all"
                  checked={selectedType === 'all'}
                  onChange={(e) => setSelectedType(e.target.value)}
                  data-testid="filter-all"
                />
                <span>All</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="location-type"
                  value="branch"
                  checked={selectedType === 'branch'}
                  onChange={(e) => setSelectedType(e.target.value)}
                  data-testid="filter-branch"
                />
                <span>Branches</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="location-type"
                  value="atm"
                  checked={selectedType === 'atm'}
                  onChange={(e) => setSelectedType(e.target.value)}
                  data-testid="filter-atm"
                />
                <span>ATMs</span>
              </label>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="space-y-4" data-testid="branch-list">
              {filteredBranches.map(branch => (
                <div
                  key={branch.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                  data-testid={`branch-item-${branch.id}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg" data-testid={`branch-name-${branch.id}`}>
                      {branch.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      branch.type === 'branch' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`} data-testid={`branch-type-${branch.id}`}>
                      {branch.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                      <span data-testid={`branch-address-${branch.id}`}>{branch.address}</span>
                    </div>
                    {branch.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={16} className="flex-shrink-0" />
                        <span data-testid={`branch-phone-${branch.id}`}>{branch.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="flex-shrink-0" />
                      <span data-testid={`branch-hours-${branch.id}`}>{branch.hours}</span>
                    </div>
                  </div>
                  <button
                    className="mt-4 text-blue-700 hover:underline text-sm"
                    data-testid={`branch-directions-${branch.id}`}
                  >
                    Get Directions →
                  </button>
                </div>
              ))}
              {filteredBranches.length === 0 && (
                <div className="bg-white rounded-lg shadow-md p-8 text-center" data-testid="no-branches">
                  <p className="text-gray-500">No locations found. Try adjusting your search.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gray-200 rounded-lg overflow-hidden h-[600px] flex items-center justify-center" data-testid="map-placeholder">
            <div className="text-center text-gray-500">
              <MapPin size={48} className="mx-auto mb-4" />
              <p>Interactive Map Placeholder</p>
              <p className="text-sm mt-2">Map would display branch locations here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
