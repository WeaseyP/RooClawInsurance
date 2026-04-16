import React, { useState } from 'react';

// Mock data structures based on the JSON Schema
interface VehicleData {
  registrationNumber: string;
  make: string;
  model: string;
  year: string;
  isFinanced: boolean;
}

interface PropertyData {
  streetAddress: string;
  propertyType: string;
  yearBuilt: string;
  occupantStatus: string;
}

interface QuoteResult {
  provider: string;
  basePremium: number;
  bonusValue: number;
  trueValue: number;
  status: 'fetching' | 'completed' | 'failed';
}

const Dashboard: React.FC = () => {
  const [vehicle, setVehicle] = useState<VehicleData>({
    registrationNumber: '',
    make: '',
    model: '',
    year: '',
    isFinanced: false,
  });

  const [property, setProperty] = useState<PropertyData>({
    streetAddress: '',
    propertyType: 'Freestanding House',
    yearBuilt: '',
    occupantStatus: 'Owner Occupier',
  });

  const [quotes, setQuotes] = useState<QuoteResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate the OpenClaw orchestrator starting
    setQuotes([
      { provider: 'Budget Direct', basePremium: 0, bonusValue: 0, trueValue: 0, status: 'fetching' },
      { provider: 'AAMI', basePremium: 0, bonusValue: 0, trueValue: 0, status: 'fetching' },
      { provider: 'Youi', basePremium: 0, bonusValue: 0, trueValue: 0, status: 'fetching' },
    ]);

    // Mock completing a quote search after a delay
    setTimeout(() => {
      setQuotes([
        { provider: 'Budget Direct', basePremium: 1200, bonusValue: 0, trueValue: 1200, status: 'completed' },
        { provider: 'AAMI', basePremium: 1450, bonusValue: 150, trueValue: 1300, status: 'completed' },
        { provider: 'Youi', basePremium: 1380, bonusValue: 50, trueValue: 1330, status: 'completed' },
      ]);
      setIsSearching(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Project Scout-AU Dashboard</h1>
        <p className="text-gray-600">Local Agentic Insurance Quoting</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Master Profile Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Master Profile: Vehicle Data</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Registration Number</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., ABC-123"
                  value={vehicle.registrationNumber}
                  onChange={(e) => setVehicle({...vehicle, registrationNumber: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Make</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Toyota"
                  value={vehicle.make}
                  onChange={(e) => setVehicle({...vehicle, make: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Model</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Corolla"
                  value={vehicle.model}
                  onChange={(e) => setVehicle({...vehicle, model: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Year</label>
                <input
                  type="number"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 2022"
                  value={vehicle.year}
                  onChange={(e) => setVehicle({...vehicle, year: e.target.value})}
                />
              </div>
              <div className="col-span-2 flex items-center mt-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={vehicle.isFinanced}
                  onChange={(e) => setVehicle({...vehicle, isFinanced: e.target.checked})}
                />
                <label className="ml-2 block text-sm text-gray-900">Vehicle is Financed</label>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Master Profile: Property Data</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Street Address</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 123 Wallaby Way, Sydney NSW 2000"
                  value={property.streetAddress}
                  onChange={(e) => setProperty({...property, streetAddress: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Property Type</label>
                <select
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  value={property.propertyType}
                  onChange={(e) => setProperty({...property, propertyType: e.target.value})}
                >
                  <option>Freestanding House</option>
                  <option>Townhouse</option>
                  <option>Apartment</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Occupant Status</label>
                <select
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                  value={property.occupantStatus}
                  onChange={(e) => setProperty({...property, occupantStatus: e.target.value})}
                >
                  <option>Owner Occupier</option>
                  <option>Renter (Contents Only)</option>
                  <option>Landlord</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className={`px-6 py-3 rounded-md text-white font-medium shadow-sm transition-colors ${isSearching ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isSearching ? 'Agent Executing...' : 'Initiate OpenClaw Search'}
            </button>
          </div>
        </div>

        {/* Live Quote Feed Section */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden h-full flex flex-col">
            <div className="p-4 bg-gray-900 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-white flex items-center">
                <span className="relative flex h-3 w-3 mr-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSearching ? 'bg-green-400' : 'bg-gray-500'}`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${isSearching ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                </span>
                Live Quote Feed
              </h2>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              {quotes.length === 0 && !isSearching && (
                <div className="text-gray-400 text-sm text-center italic mt-10">
                  Waiting for agent initiation...
                </div>
              )}

              {quotes.map((quote, idx) => (
                <div key={idx} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-white">{quote.provider}</h3>
                    {quote.status === 'fetching' ? (
                      <span className="text-xs bg-yellow-900 text-yellow-300 px-2 py-1 rounded">Fetching...</span>
                    ) : (
                      <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">Completed</span>
                    )}
                  </div>

                  {quote.status === 'completed' ? (
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between text-gray-300">
                        <span>Base Premium:</span>
                        <span>${quote.basePremium}</span>
                      </div>
                      {quote.bonusValue > 0 && (
                        <div className="flex justify-between text-green-400">
                          <span>Sign-up Bonus/Points:</span>
                          <span>-${quote.bonusValue}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-white font-bold border-t border-gray-600 mt-2 pt-2">
                        <span>True Value:</span>
                        <span>${quote.trueValue}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="animate-pulse flex space-x-4 mt-4">
                      <div className="flex-1 space-y-3 py-1">
                        <div className="h-2 bg-gray-600 rounded"></div>
                        <div className="h-2 bg-gray-600 rounded w-5/6"></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
