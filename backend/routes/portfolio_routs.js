const express = require('express')
const router = express.Router()
const portfolioController = require('../controller/portfolio_controller')

// Get portfolio by username
router.get('/:username', portfolioController.getPortfolio)

// Create new portfolio
router.post('', portfolioController.createPortfolio)

// Update entire portfolio
router.put('/:username', portfolioController.updatePortfolio)


module.exports = router

