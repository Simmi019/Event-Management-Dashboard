import React, { useState, useEffect } from 'react';
import { Calculator, CheckCircle, Users, Calendar, MapPin, Send, Clock } from 'lucide-react';

const Quote = () => {
  const [quoteData, setQuoteData] = useState({
    eventType: '',
    eventDate: '',
    guestCount: '',
    duration: '',
    location: '', 
    services: [],
    specialRequests: '',
    budget: ''
  }); 

  const [estimatedCost, setEstimatedCost] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const eventTypes = [
  { name: 'Corporate Conference', basePrice: 50000, multiplier: 1.2 },
  { name: 'Product Launch', basePrice: 75000, multiplier: 1.5 },
  { name: 'Wedding Ceremony', basePrice: 100000, multiplier: 2.0 },
  { name: 'Birthday Party', basePrice: 20000, multiplier: 0.8 },
  { name: 'Anniversary Celebration', basePrice: 30000, multiplier: 1.0 },
  { name: 'Festival Event', basePrice: 50000, multiplier: 1.3 },
  { name: 'Trade Show', basePrice: 80000, multiplier: 1.5 },
  { name: 'Seminar/Workshop', basePrice: 25000, multiplier: 1.0 },
  { name: 'Other', basePrice: 30000, multiplier: 1.0 }
];

const serviceOptions = [
  { name: 'Full Event Planning', price: 15000, icon: '📋' },
  { name: 'Venue Booking', price: 10000, icon: '🏛️' },
  { name: 'Catering Services', price: 1500, icon: '🍽️' }, // per guest (adjust formula)
  { name: 'Decoration & Styling', price: 20000, icon: '🎨' },
  { name: 'Entertainment & Music', price: 15000, icon: '🎵' },
  { name: 'Photography', price: 12000, icon: '📸' },
  { name: 'Transportation', price: 8000, icon: '🚐' },
  { name: 'Audio/Visual Setup', price: 10000, icon: '🔊' }
];


  const handleInputChange = (field, value) => {
    setQuoteData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateEstimate = () => {
    const selectedEventType = eventTypes.find(type => type.name === quoteData.eventType);
    if (!selectedEventType) return 0;
    
    let cost = selectedEventType.basePrice * selectedEventType.multiplier;
    cost += (parseInt(quoteData.guestCount) || 0) * 500;
    cost += (parseInt(quoteData.duration) || 0) * 10000;
    
    quoteData.services.forEach(service => {
      const serviceOption = serviceOptions.find(opt => opt.name === service);
      if (serviceOption) {
        cost += serviceOption.price;
      }
    });
    
    return cost;
  };

  useEffect(() => {
    setEstimatedCost(calculateEstimate());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteData]);
  const handleSubmit = () => {
    if (!quoteData.eventType || !quoteData.eventDate || !quoteData.guestCount || !quoteData.duration) {
      alert('Please fill in all required fields');
      return;
    }
    
    console.log('Quote submitted:', quoteData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Quote Request Sent!</h3>
          <p className="text-gray-600 mb-4">We'll review your requirements and send you a detailed quote within 24 hours.</p>
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-700">
              <strong>Estimated Cost: ₹{estimatedCost.toLocaleString()}</strong>
            </p>
            <p className="text-xs text-blue-600 mt-1">Final quote may vary based on specific requirements</p>
          </div>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Request Another Quote
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2">
          <Calculator className="w-6 h-6 text-blue-600" />
          Get Quote
        </h2>
        <p className="text-gray-600">Tell us about your event requirements</p>
      </div>

      <div className="space-y-6">
        {/* Basic Event Details */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Type <span className="text-red-500">*</span>
            </label>
            <select
              value={quoteData.eventType}
              onChange={(e) => handleInputChange('eventType', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Event Type</option>
              {eventTypes.map((type) => (
                <option key={type.name} value={type.name}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Event Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={quoteData.eventDate}
              onChange={(e) => handleInputChange('eventDate', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="w-4 h-4 inline mr-1" />
              Number of Guests <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={quoteData.guestCount}
              onChange={(e) => handleInputChange('guestCount', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter guest count"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Clock className="w-4 h-4 inline mr-1" />
              Duration (hours) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={quoteData.duration}
              onChange={(e) => handleInputChange('duration', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Event duration"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Event Location
          </label>
          <input
            type="text"
            value={quoteData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter event location or venue preference"
          />
        </div>

        {/* Services */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Services Required</label>
          <div className="grid md:grid-cols-2 gap-3">
            {serviceOptions.map((service) => (
              <label key={service.name} className="flex items-center p-3 bg-gray-50 rounded-lg border cursor-pointer hover:bg-blue-50 transition-colors">
                <input
                  type="checkbox"
                  value={service.name}
                  checked={quoteData.services.includes(service.name)}
                  onChange={(e) => {
                    const newServices = e.target.checked
                      ? [...quoteData.services, service.name]
                      : quoteData.services.filter(s => s !== service.name);
                    handleInputChange('services', newServices);
                  }}
                  className="mr-3 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <div className="font-medium text-gray-800 flex items-center gap-2">
                    <span>{service.icon}</span>
                    {service.name}
                  </div>
                  <div className="text-sm text-gray-600">₹{service.price.toLocaleString()}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Budget and Special Requests */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
            <input
              type="number"
              value={quoteData.budget}
              onChange={(e) => handleInputChange('budget', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Your budget range"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
            <textarea
              value={quoteData.specialRequests}
              onChange={(e) => handleInputChange('specialRequests', e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="3"
              placeholder="Any special requirements..."
            />
          </div>
        </div>

        {/* Cost Estimate */}
        {estimatedCost > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-gray-800">Estimated Cost</h4>
                <p className="text-sm text-gray-600">Preliminary estimate based on selections</p>
              </div>
              <div className="text-2xl font-bold text-blue-600">
                ₹{estimatedCost.toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Get Detailed Quote
        </button>
        <p className="text-center text-sm text-gray-500">
          We'll respond with a detailed quote within 24 hours
        </p>
      </div>
    </div>
  );
};

export default Quote;