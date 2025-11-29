const express = require('express');
const router = express.Router();
const portfolioTemplateController = require('../controller/portfolio_temp_controller');

// GET portfolio by username
router.get('/:username', portfolioTemplateController.getPortfolioTemplateByUsername);

// CREATE portfolio
router.post('/', portfolioTemplateController.createPortfolioTemplate);

// UPDATE portfolio by username
router.put('/:username', portfolioTemplateController.updatePortfolioTemplateByUsername);

// DELETE portfolio by username
router.delete('/:username', portfolioTemplateController.deletePortfolioTemplateByUsername);

module.exports = router;