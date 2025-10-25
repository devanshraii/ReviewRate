const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

reviewSchema.statics.calculateStats = async function (companyId) {
  const stats = await this.aggregate([
    {
      $match: { company: companyId },
    },
    {
      $group: {
        _id: '$company',
        reviewCount: { $sum: 1 },
        averageRating: { $avg: '$rating' },
      },
    },
  ]);

  try {
    if (stats.length > 0) {
      await this.model('Company').findByIdAndUpdate(companyId, {
        reviewCount: stats[0].reviewCount,
        averageRating: stats[0].averageRating,
      });
    } else {
      await this.model('Company').findByIdAndUpdate(companyId, {
        reviewCount: 0,
        averageRating: 0,
      });
    }
  } catch (err) {
    console.error(err);
  }
};

reviewSchema.post('save', function () {
  this.constructor.calculateStats(this.company);
});

reviewSchema.post('remove', function () {
  this.constructor.calculateStats(this.company);
});

module.exports = mongoose.model('Review', reviewSchema);