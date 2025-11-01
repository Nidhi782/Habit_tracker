const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');

// @route   GET /api/medicines/search
// @desc    Search medicines by name
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ 
        success: false, 
        message: 'Search query is required' 
      });
    }

    const medicines = await Medicine.find({
      $or: [
        { name: new RegExp(query, 'i') },
        { genericName: new RegExp(query, 'i') }
      ]
    }).limit(20);

    res.json({
      success: true,
      count: medicines.length,
      data: medicines
    });
  } catch (error) {
    console.error('Error searching medicines:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error searching medicines',
      error: error.message 
    });
  }
});

// @route   GET /api/medicines/compare/:id
// @desc    Compare prices for a specific medicine
// @access  Public
router.get('/compare/:id', async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({ 
        success: false, 
        message: 'Medicine not found' 
      });
    }

    // Sort prices by finalPrice to show cheapest first
    const sortedPrices = medicine.prices.sort((a, b) => a.finalPrice - b.finalPrice);
    
    const cheapestPrice = sortedPrices[0];
    const averagePrice = sortedPrices.reduce((sum, p) => sum + p.finalPrice, 0) / sortedPrices.length;
    const savings = sortedPrices[sortedPrices.length - 1].finalPrice - cheapestPrice.finalPrice;

    res.json({
      success: true,
      data: {
        medicine: {
          name: medicine.name,
          genericName: medicine.genericName,
          manufacturer: medicine.manufacturer,
          dosageForm: medicine.dosageForm,
          strength: medicine.strength,
          prescriptionRequired: medicine.prescriptionRequired
        },
        prices: sortedPrices,
        analysis: {
          cheapestPrice: cheapestPrice.finalPrice,
          cheapestPharmacy: cheapestPrice.pharmacy,
          averagePrice: averagePrice.toFixed(2),
          maxSavings: savings.toFixed(2),
          totalPharmacies: sortedPrices.length
        }
      }
    });
  } catch (error) {
    console.error('Error comparing prices:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error comparing medicine prices',
      error: error.message 
    });
  }
});

// @route   GET /api/medicines/:id
// @desc    Get medicine details by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({ 
        success: false, 
        message: 'Medicine not found' 
      });
    }

    res.json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('Error fetching medicine:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching medicine',
      error: error.message 
    });
  }
});

// @route   POST /api/medicines
// @desc    Add a new medicine
// @access  Admin
router.post('/', async (req, res) => {
  try {
    const medicine = new Medicine(req.body);
    await medicine.save();

    res.status(201).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('Error creating medicine:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating medicine',
      error: error.message 
    });
  }
});

// @route   PUT /api/medicines/:id
// @desc    Update medicine
// @access  Admin
router.put('/:id', async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!medicine) {
      return res.status(404).json({ 
        success: false, 
        message: 'Medicine not found' 
      });
    }

    res.json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('Error updating medicine:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating medicine',
      error: error.message 
    });
  }
});

module.exports = router;
