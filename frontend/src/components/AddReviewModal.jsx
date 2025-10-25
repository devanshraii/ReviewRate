import React, { useState } from 'react';
import { FaStar, FaTimes } from 'react-icons/fa';
import api from '../api';

const AddReviewModal = ({ isOpen, onClose, companyId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [fullName, setFullName] = useState('');
  const [subject, setSubject] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName || !subject || !reviewText || rating === 0) {
      setError('All fields and a rating are required.');
      return;
    }

    try {
      await api.post(`/companies/${companyId}/reviews`, {
        fullName,
        subject,
        reviewText,
        rating,
      });

      setFullName('');
      setSubject('');
      setReviewText('');
      setRating(0);
      onReviewAdded();
    } catch (err) {
      console.error('Error adding review:', err);
      setError('Failed to add review. Please try again.');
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
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-purple-gradient rounded-full opacity-80 filter blur-xl"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-6 text-gray-500 hover:text-gray-800 z-10"
          >
            <FaTimes size={20} />
          </button>
          <h2 className="text-3xl font-bold text-center mb-8 relative z-10">Add Review</h2>

          <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                placeholder="Enter"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                placeholder="Enter"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label htmlFor="review" className="block text-sm font-medium text-gray-700 mb-1">
                Enter your Review
              </label>
              <textarea
                id="review"
                placeholder="Description"
                rows="4"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <div className="flex items-center space-x-2">
                {[...Array(5)].map((_, index) => {
                  const starValue = index + 1;
                  return (
                    <label key={starValue}>
                      <input
                        type="radio"
                        name="rating"
                        value={starValue}
                        onClick={() => setRating(starValue)}
                        className="hidden"
                      />
                      <FaStar
                        size={32}
                        className="cursor-pointer"
                        color={starValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
                        onMouseEnter={() => setHover(starValue)}
                        onMouseLeave={() => setHover(0)}
                      />
                    </label>
                  );
                })}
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

export default AddReviewModal;