// const mongoose = require('mongoose')

// const portfolioSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true,
//     index: true
//   },
//   hero: {
//     fullName: { type: String, default: '' },
//     tagline: { type: String, default: '' },
//     intro: { type: String, default: '' },
//     photoUrl: { type: String, default: '' }
//   },
//   about: {
//     shortIntro: { type: String, default: '' },
//     passion: { type: String, default: '' },
//     qualities: [String],
//     resumeUrl: { type: String, default: '' },
//     resumeFilename: { type: String, default: '' }
//   },
//   skills: {
//     categories: [{
//       title: String,
//       items: [String]
//     }]
//   },
//   projects: [{
//     title: String,
//     description: String,
//     imageUrl: String,
//     skills: [String],
//     year: Number,
//     featured: Boolean,
//     liveUrl: String,
//     githubUrl: String
//   }],
//   experience: [{
//     role: String,
//     company: String,
//     startDate: String,
//     endDate: String,
//     current: Boolean,
//     type: String,
//     location: String,
//     description: String,
//     contributions: [String],
//     technologies: [String]
//   }],
//   education: [{
//     institution: String,
//     degree: String,
//     place: String,
//     status: String,
//     description: String,
//     achievements: [String]
//   }],
//   certificates: [{
//     title: String,
//     organization: String,
//     imageUrl: String,
//     month: String,
//     year: String,
//     credentialId: String,
//     skills: [String],
//     url: String
//   }],
//   contact: {
//     email: { type: String, default: '' },
//     phone: { type: String, default: '' },
//     location: { type: String, default: '' },
//     linkedin: { type: String, default: '' },
//     github: { type: String, default: '' },
//     twitter: { type: String, default: '' },
//     instagram: { type: String, default: '' },
//     facebook: { type: String, default: '' }
//   }
// }, {
//   timestamps: true
// });


// module.exports = mongoose.model('Portfolio',portfolioSchema)



const mongoose = require('mongoose');
const { Schema } = mongoose;

// A simple regex to validate basic URL formats.
const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;

// --- Sub-schemas for better modularity ---

const contactSchema = new Schema({
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.']
  },
  phone: { type: String, trim: true },
  location: { type: String, trim: true },
  linkedin: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] },
  github: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] },
  twitter: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] }
}, { _id: false }); // _id is not needed for single-nested subdocuments.

const heroSchema = new Schema({
  fullName: { type: String, trim: true, default: '' },
  tagline: { type: String, trim: true, default: '' },
  intro: { type: String, trim: true, default: '' },
  photoUrl: { type: String, trim: true, default: '' }
}, { _id: false });

const aboutSchema = new Schema({
  shortIntro: { type: String, trim: true, default: '' },
  passion: { type: String, trim: true, default: '' },
  qualities: [{ type: String, trim: true }],
  resumeUrl: { type: String, trim: true, default: '' },
  resumeFilename: { type: String, trim: true, default: '' }
}, { _id: false });

const skillCategorySchema = new Schema({
  title: { type: String, required: true, trim: true },
  items: [{ type: String, trim: true }]
}, { _id: false });

const projectSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  imageUrl: { type: String, trim: true },
  skills: [{ type: String, trim: true }],
  year: { type: Number },
  featured: { type: Boolean, default: false },
  liveUrl: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] },
  githubUrl: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] }
}); // Arrays of subdocuments get a default _id, which is useful.

const experienceSchema = new Schema({
  role: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date }, // Not required, for current jobs
  current: { type: Boolean, default: false },
  type: { type: String, trim: true }, // e.g., "Full-time", "Internship"
  location: { type: String, trim: true },
  description: { type: String, trim: true },
  contributions: [{ type: String, trim: true }],
  technologies: [{ type: String, trim: true }]
});

const educationSchema = new Schema({
  institution: { type: String, required: true, trim: true },
  degree: { type: String, required: true, trim: true },
  place: { type: String, trim: true },
  status: { type: String, trim: true }, // e.g., "Completed", "In Progress"
  description: { type: String, trim: true },
  achievements: [{ type: String, trim: true }]
});

const certificateSchema = new Schema({
  title: { type: String, required: true, trim: true },
  organization: { type: String, required: true, trim: true },
  issueDate: { type: Date, required: true },
  credentialId: { type: String, trim: true },
  skills: [{ type: String, trim: true }],
  url: { type: String, trim: true, match: [urlRegex, 'Please use a valid URL.'] }
});


// --- Main Portfolio Schema ---

const portfolioSchema = new Schema({
  username: {
    type: String,
    required: [true, 'Username is required.'],
    unique: true,
    lowercase: true,
    trim: true,
    index: true // Index for faster queries by username
  },
  hero: {
    type: heroSchema,
    default: () => ({})
  },
  about: {
    type: aboutSchema,
    default: () => ({})
  },
  skills: {
    categories: {
        type: [skillCategorySchema],
        default: []
    }
  },
  projects: {
    type: [projectSchema],
    default: []
  },
  experience: {
    type: [experienceSchema],
    default: []
  },
  education: {
    type: [educationSchema],
    default: []
  },
  certificates: {
    type: [certificateSchema],
    default: []
  },
  contact: {
    type: contactSchema,
    default: () => ({})
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});


module.exports = mongoose.model('Portfolio', portfolioSchema);