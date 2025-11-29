const PortfolioTemplate = require('../model/portfolio_temp_model')

// Get portfolio by username
exports.getPortfolioTemplateByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    
    const portfolio = await PortfolioTemplate.findOne({ username });
    
    if (!portfolio) {
      return res.status(404).json({ 
        success: false,
        message: 'Portfolio not found' 
      });
    }
    
    res.status(200).json({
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
};

// Create portfolio for a user
exports.createPortfolioTemplate = async (req, res) => {
  try {
    const { username, navBarPos, portfolioTemplateConfig } = req.body;
    
    // Validation
    if (!username || !navBarPos || !portfolioTemplateConfig) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username, navBarPos, and portfolioConfig'
      });
    }
    
    // Check if portfolio already exists
    const existingPortfolio = await PortfolioTemplate.findOne({ username });
    if (existingPortfolio) {
      return res.status(409).json({
        success: false,
        message: 'Portfolio already exists for this username'
      });
    }
    
    const portfolio = await PortfolioTemplate.create({
      username,
      navBarPos,
      portfolioTemplateConfig
    });
    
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


// Update portfolio by username
exports.updatePortfolioTemplateByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const { navBarPos, portfolioTemplateConfig } = req.body;
    
    const updateData = {};
    if (navBarPos) updateData.navBarPos = navBarPos;
    if (portfolioTemplateConfig) updateData.portfolioTemplateConfig = portfolioTemplateConfig;
    
    const portfolio = await PortfolioTemplate.findOneAndUpdate(
      { username },
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }
    
    res.status(200).json({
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


// Delete portfolio by username
exports.deletePortfolioTemplateByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    
    const portfolio = await PortfolioTemplate.findOneAndDelete({ username });
    
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Portfolio deleted successfully',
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

