const Portfolio = require('../model/portfolio_model')

exports.getPortfolio =  async (req, res) => {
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
}

exports.createPortfolio = async (req, res) => {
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
};



exports.updatePortfolio = async (req, res) => {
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
}

