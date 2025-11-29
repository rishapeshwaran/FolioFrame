const mongoose = require('mongoose');

const portfolioTemplateConfig = new mongoose.Schema({
  order: {
    type: Number,
    required: true
  },
  section_id: {
    type: String,
    required: true
  },
  template: {
    type: Number,
    required: true
  }
}, { _id: false });

const portfolioTemplate = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  navBarPos: {
    type: String,
    required: true,
    enum: ['left', 'right', 'top', 'bottom']
  },
  portfolioTemplateConfig: {
    type: [portfolioTemplateConfig],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('PortfolioTemplate', portfolioTemplate);