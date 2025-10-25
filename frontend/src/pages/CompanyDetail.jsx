import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { FaBuilding, FaStar, FaUserCircle } from 'react-icons/fa';
import AddReviewModal from '../components/AddReviewModal';
import api from '../api';

const formatDate = (isoDate) => {
  if (!isoDate) return 'N/A';
  return new Date(isoDate).toLocaleString('en-GB');
};

const StarRating = ({ rating, size = 'text-xl' }) => {
  const totalStars = 5;
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = totalStars - fullStars - halfStar;

  return (
    <div className={`flex text-yellow-500 ${size}`}>
      {[...Array(fullStars)].map((_, i) => <FaStar key={`full-${i}`} />)}
      {halfStar === 1 && <FaStar className="text-yellow-500" />}
      {[...Array(emptyStars)].map((_, i) => <FaStar key={`empty-${i}`} className="text-gray-300" />)}
    </div>
  );
};


const CompanyDetail = () => {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const { id } = useParams();

  const fetchCompanyDetails = useCallback(async () => {
    try {
      const res = await api.get(`/companies/${id}`);
      setCompany(res.data.company);
      setReviews(res.data.reviews);
    } catch (err) {
      console.error('Error fetching company details:', err);
    }
  }, [id, reviews]);

  useEffect(() => {
    fetchCompanyDetails();
  }, [fetchCompanyDetails]);

  const onReviewAdded = () => {
    setIsReviewModalOpen(false);
    fetchCompanyDetails();
  };

  if (!company) {
    return <div className="text-center p-10">Loading...</div>;
  }

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-6 mb-6">
        <div
          className={`w-24 h-24 bg-blue-900 rounded-lg flex items-center justify-center text-white text-4xl font-bold flex-shrink-0`}
        >
          <FaBuilding />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{company.name}</h1>
          <p className="text-gray-600 text-sm my-1">{company.location}</p>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-yellow-500">{company.averageRating.toFixed(1)}</span>
            <StarRating rating={company.averageRating} />
            <span className="text-gray-600">({company.reviewCount} Reviews)</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-sm text-gray-500 mb-4">Founded on: {new Date(company.foundedOn).toLocaleDateString('en-GB')}</p>
          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="bg-purple-gradient text-white font-semibold py-2 px-6 rounded-lg shadow hover:opacity-90 transition-opacity"
          >
            + Add Review
          </button>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">Result Found: {reviews.length}</h2>

      <div className="space-y-6">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review._id} className="bg-white p-6 rounded-lg shadow-md flex gap-4">
              <FaUserCircle className="text-gray-400" size={48} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{review.fullName}</h3>
                    <p className="text-sm text-gray-500">{formatDate(review.createdAt)}</p>
                  </div>
                  <StarRating rating={review.rating} size="text-lg" />
                </div>
                <h4 className="font-semibold text-gray-800 mt-3">{review.subject}</h4>
                <p className="text-gray-700 mt-2">{review.text}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 bg-white p-6 rounded-lg shadow-md">Be the first to add a review!</p>
        )}
      </div>

      <AddReviewModal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} companyId={id} onReviewAdded={onReviewAdded} />
    </>
  );
};

export default CompanyDetail;