const express = require('express');
const router = express.Router();
const {
  addCompany,
  getAllCompanies,
  getCompanyById,
  addReviewToCompany,
} = require('../controllers/companyController');

router.route('/').get(getAllCompanies).post(addCompany);
router.route('/:id').get(getCompanyById);
router.route('/:id/reviews').post(addReviewToCompany);

module.exports = router;