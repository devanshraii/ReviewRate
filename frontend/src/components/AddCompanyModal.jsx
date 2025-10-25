import React, { useState } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaTimes } from 'react-icons/fa';
import api from '../api';

const AddCompanyModal = ({ isOpen, onClose, onCompanyAdded }) => {
  const [companyName, setCompanyName] = useState('');
  const [location, setLocation] = useState('');
  const [foundedOn, setFoundedOn] = useState('');
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!companyName || !location || !foundedOn || !city) {
      setError('All fields are required.');
      return;
    }

    try {
      await api.post('/companies', {
        companyName,
        location,
        foundedOn,
        city,
      });
      
      setCompanyName('');
      setLocation('');
      setFoundedOn('');
      setCity('');
      onCompanyAdded();
    } catch (err) {
      console.error('Error adding company:', err);
      setError('Failed to add company. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-8">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full opacity-90"></div>
        <div className="absolute -top-5 -left-5 w-20 h-20 bg-gradient-to-br from-fuchsia-400 to-purple-500 rounded-full opacity-80 blur-sm"></div>

          <button
            onClick={onClose}
            className="absolute top-4 right-6 text-gray-500 hover:text-gray-800 z-10"
          >
            <FaTimes size={20} />
          </button>
          <h2 className="text-3xl font-bold text-center mb-8 relative z-10">Add Company</h2>

          <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
                Company name
              </label>
              <input
                type="text"
                id="companyName"
                placeholder="Enter..."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="location"
                  placeholder="Enter full address"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 pr-10"
                />
                <FaMapMarkerAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="foundedOn" className="block text-sm font-medium text-gray-700 mb-1">
                  Founded on
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="foundedOn"
                    placeholder="DD/MM/YYYY"
                    value={foundedOn}
                    onChange={(e) => setFoundedOn(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <FaCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label htmlFor="cityModal" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  id="cityModal"
                  placeholder="e.g., Indore"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-purple-gradient text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:opacity-90 transition-opacity"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCompanyModal;