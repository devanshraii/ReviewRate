import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaBuilding, FaSearch } from 'react-icons/fa';
import AddCompanyModal from '../components/AddCompanyModal';
import api from '../api';

const formatDate = (isoDate) => {
  if (!isoDate) return 'N/A';
  return new Date(isoDate).toLocaleDateString('en-GB');
};

const StarRating = ({ rating }) => {
  const totalStars = 5;
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = totalStars - fullStars - halfStar;

  return (
    <div className="flex text-yellow-500">
      {[...Array(fullStars)].map((_, i) => <FaStar key={`full-${i}`} />)}
      {halfStar === 1 && <FaStar className="text-yellow-500" />}
      {[...Array(emptyStars)].map((_, i) => <FaStar key={`empty-${i}`} className="text-gray-300" />)}
    </div>
  );
};

const CompanyList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [companyCount, setCompanyCount] = useState(0);

  const [city, setCity] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('date');

  const fetchCompanies = useCallback(async () => {
    try {
      const params = {
        city: city,
        sort: sort,
      };
      if (search) {
        params.search = search;
      }
      
      const res = await api.get('/companies', { params });
      setCompanies(res.data.data);
      setCompanyCount(res.data.count);
    } catch (err) {
      console.error('Error fetching companies:', err);
    }
  }, [city, search, sort]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const handleFindCompany = () => {
    fetchCompanies();
  };

  const onCompanyAdded = () => {
    setIsModalOpen(false);
    fetchCompanies();
  };

  return (
    <>
      <div className="my-6 p-6 bg-white rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                Search Company
              </label>
              <div className="relative">
                <input
                  id="search"
                  type="text"
                  placeholder="Company name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                Select City
              </label>
              <div className="relative">
                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <FaMapMarkerAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-600" />
              </div>
            </div>
          </div>
          <button
            onClick={handleFindCompany}
            className="w-full bg-purple-gradient bg-[linear-gradient(137deg,rgba(209,0,243,1)_0%,rgba(0,43,197,1)_100%)] text-white font-semibold py-2 px-4 rounded-lg shadow hover:opacity-90 transition-opacity"
          >
            Find Company
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-purple-gradient bg-[linear-gradient(137deg,rgba(209,0,243,1)_0%,rgba(0,43,197,1)_100%)] text-white font-semibold py-2 px-4 rounded-lg shadow hover:opacity-90 transition-opacity"
          >
            + Add Company
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">Result Found: {companyCount}</p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-gray-700">
            Sort:
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="date">Date</option>
            <option value="name">Name</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {companies.length > 0 ? (
          companies.map((company) => (
            <div key={company._id} className="bg-white p-6 rounded-lg shadow-md flex items-center gap-6">
              <div
                className={`w-24 h-24 bg-blue-900 rounded-lg flex items-center justify-center text-white text-4xl font-bold flex-shrink-0`}
              >
                <FaBuilding />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">{company.name}</h2>
                <p className="text-gray-600 text-sm my-1">{company.location}</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg text-yellow-500">{company.averageRating.toFixed(1)}</span>
                  <StarRating rating={company.averageRating} />
                  <span className="text-gray-600">({company.reviewCount} Reviews)</span>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between h-full">
                <p className="text-sm text-gray-500">
                  Founded on: {formatDate(company.foundedOn)}
                </p>
                <Link
                  to={`/company/${company._id}`}
                  className="mt-4 bg-gray-800 text-white font-semibold py-2 px-6 rounded-lg shadow hover:bg-gray-700 transition-colors"
                >
                  Detail Review
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No companies found.</p>
        )}
      </div>

      <AddCompanyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCompanyAdded={onCompanyAdded} />
    </>
  );
};

export default CompanyList;