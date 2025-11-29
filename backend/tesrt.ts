// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increased limit for base64 images
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Portfolio Schema
const portfolioSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  hero: {
    fullName: { type: String, default: '' },
    tagline: { type: String, default: '' },
    intro: { type: String, default: '' },
    photoUrl: { type: String, default: '' }
  },
  about: {
    shortIntro: { type: String, default: '' },
    passion: { type: String, default: '' },
    qualities: [String],
    resumeUrl: { type: String, default: '' },
    resumeFilename: { type: String, default: '' }
  },
  skills: {
    categories: [{
      title: String,
      items: [String]
    }]
  },
  projects: [{
    title: String,
    description: String,
    imageUrl: String,
    skills: [String],
    year: Number,
    featured: Boolean,
    liveUrl: String,
    githubUrl: String
  }],
  experience: [{
    role: String,
    company: String,
    startDate: String,
    endDate: String,
    current: Boolean,
    type: String,
    location: String,
    description: String,
    contributions: [String],
    technologies: [String]
  }],
  education: [{
    institution: String,
    degree: String,
    place: String,
    status: String,
    description: String,
    achievements: [String]
  }],
  certificates: [{
    title: String,
    organization: String,
    imageUrl: String,
    month: String,
    year: String,
    credentialId: String,
    skills: [String],
    url: String
  }],
  contact: {
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' }
  }
}, {
  timestamps: true
});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

// ==================== ROUTES ====================

// Get portfolio by username
app.get('/api/portfolio/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const portfolio = await Portfolio.findOne({ username: username.toLowerCase() });
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    res.json({ 
      success: true, 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Create new portfolio
app.post('/api/portfolio', async (req, res) => {
  try {
    const { username, ...portfolioData } = req.body;
    
    if (!username) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username is required' 
      });
    }
    
    // Check if username already exists
    const existingPortfolio = await Portfolio.findOne({ 
      username: username.toLowerCase() 
    });
    
    if (existingPortfolio) {
      return res.status(409).json({ 
        success: false, 
        message: 'Username already exists' 
      });
    }
    
    const portfolio = new Portfolio({
      username: username.toLowerCase(),
      ...portfolioData
    });
    
    await portfolio.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Portfolio created successfully', 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Update entire portfolio
app.put('/api/portfolio/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const updateData = req.body;
    
    // Remove username from update data to prevent changing it
    delete updateData.username;
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { username: username.toLowerCase() },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Portfolio updated successfully', 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Update specific section
app.patch('/api/portfolio/:username/:section', async (req, res) => {
  try {
    const { username, section } = req.params;
    const updateData = req.body;
    
    const validSections = ['hero', 'about', 'skills', 'contact'];
    
    if (!validSections.includes(section)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid section' 
      });
    }
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { username: username.toLowerCase() },
      { $set: { [section]: updateData } },
      { new: true, runValidators: true }
    );
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: `${section} updated successfully`, 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Add item to array (projects, experience, education, certificates)
app.post('/api/portfolio/:username/:section', async (req, res) => {
  try {
    const { username, section } = req.params;
    const newItem = req.body;
    
    const validArraySections = ['projects', 'experience', 'education', 'certificates'];
    
    if (!validArraySections.includes(section)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid section' 
      });
    }
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { username: username.toLowerCase() },
      { $push: { [section]: newItem } },
      { new: true, runValidators: true }
    );
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: `Item added to ${section} successfully`, 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Update item in array by index
app.put('/api/portfolio/:username/:section/:index', async (req, res) => {
  try {
    const { username, section, index } = req.params;
    const updateData = req.body;
    
    const validArraySections = ['projects', 'experience', 'education', 'certificates'];
    
    if (!validArraySections.includes(section)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid section' 
      });
    }
    
    const itemIndex = parseInt(index);
    
    if (isNaN(itemIndex) || itemIndex < 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid index' 
      });
    }
    
    const portfolio = await Portfolio.findOne({ 
      username: username.toLowerCase() 
    });
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    if (!portfolio[section][itemIndex]) {
      return res.status(404).json({ 
        success: false, 
        message: 'Item not found at given index' 
      });
    }
    
    // Update the specific item
    portfolio[section][itemIndex] = {
      ...portfolio[section][itemIndex].toObject(),
      ...updateData
    };
    
    await portfolio.save();
    
    res.json({ 
      success: true, 
      message: `Item in ${section} updated successfully`, 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Delete item from array by index
app.delete('/api/portfolio/:username/:section/:index', async (req, res) => {
  try {
    const { username, section, index } = req.params;
    
    const validArraySections = ['projects', 'experience', 'education', 'certificates'];
    
    if (!validArraySections.includes(section)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid section' 
      });
    }
    
    const itemIndex = parseInt(index);
    
    if (isNaN(itemIndex) || itemIndex < 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid index' 
      });
    }
    
    const portfolio = await Portfolio.findOne({ 
      username: username.toLowerCase() 
    });
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    if (!portfolio[section][itemIndex]) {
      return res.status(404).json({ 
        success: false, 
        message: 'Item not found at given index' 
      });
    }
    
    portfolio[section].splice(itemIndex, 1);
    await portfolio.save();
    
    res.json({ 
      success: true, 
      message: `Item removed from ${section} successfully`, 
      data: portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Delete entire portfolio
app.delete('/api/portfolio/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    const portfolio = await Portfolio.findOneAndDelete({ 
      username: username.toLowerCase() 
    });
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false, 
        message: 'Portfolio not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Portfolio deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Check username availability
app.get('/api/check-username/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const portfolio = await Portfolio.findOne({ 
      username: username.toLowerCase() 
    });
    
    res.json({ 
      success: true, 
      available: !portfolio 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});