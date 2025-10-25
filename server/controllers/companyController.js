const Company = require('../models/company');
const Review = require('../models/Review');

const addCompany = async (req, res) => {
  try {
    const { companyName, location, foundedOn, city } = req.body;
    
    if (!companyName || !location || !foundedOn || !city) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const company = await Company.create({
      name: companyName,
      location,
      foundedOn,
      city,
    });

    res.status(201).json(company);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getAllCompanies = async (req, res) => {
  try {
    let query = {};
    const { city, search } = req.query;

    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    let sort = {};
    const { sort: sortBy } = req.query;

    if (sortBy === 'name') {
      sort.name = 1;
    } else if (sortBy === 'rating') {
      sort.averageRating = -1;
    } else if (sortBy === 'date') {
      sort.foundedOn = -1;
    } else {
      sort.createdAt = -1;
    }

    const companies = await Company.find(query).sort(sort);
    res.status(200).json({
      count: companies.length,
      data: companies
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const reviews = await Review.find({ company: req.params.id }).sort({ createdAt: -1 });

    res.status(200).json({ company, reviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const addReviewToCompany = async (req, res) => {
  try {
    const { fullName, subject, reviewText, rating } = req.body;
    const companyId = req.params.id;

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const review = await Review.create({
      fullName,
      subject,
      text: reviewText,
      rating,
      company: companyId,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  addCompany,
  getAllCompanies,
  getCompanyById,
  addReviewToCompany,
};