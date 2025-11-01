const express = require('express');
const router = express.Router();
const ServiceProvider = require('../models/ServiceProvider');

// @route   GET /api/providers
// @desc    Get all service providers with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { type, availability, minRate, maxRate, city } = req.query;
    const filter = {};

    if (type) filter.type = type;
    if (availability) filter.availability = availability === 'true';
    if (city) filter['address.city'] = new RegExp(city, 'i');
    
    if (minRate || maxRate) {
      filter.hourlyRate = {};
      if (minRate) filter.hourlyRate.$gte = Number(minRate);
      if (maxRate) filter.hourlyRate.$lte = Number(maxRate);
    }

    const providers = await ServiceProvider.find(filter).sort({ rating: -1 });

    res.json({
      success: true,
      count: providers.length,
      data: providers
    });
  } catch (error) {
    console.error('Error fetching providers:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching service providers',
      error: error.message 
    });
  }
});

// @route   GET /api/providers/:id
// @desc    Get provider by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({ 
        success: false, 
        message: 'Service provider not found' 
      });
    }

    res.json({
      success: true,
      data: provider
    });
  } catch (error) {
    console.error('Error fetching provider:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching service provider',
      error: error.message 
    });
  }
});

// @route   POST /api/providers
// @desc    Create a new service provider
// @access  Admin
router.post('/', async (req, res) => {
  try {
    const provider = new ServiceProvider(req.body);
    await provider.save();

    res.status(201).json({
      success: true,
      data: provider
    });
  } catch (error) {
    console.error('Error creating provider:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating service provider',
      error: error.message 
    });
  }
});

// @route   PUT /api/providers/:id
// @desc    Update service provider
// @access  Admin
router.put('/:id', async (req, res) => {
  try {
    const provider = await ServiceProvider.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!provider) {
      return res.status(404).json({ 
        success: false, 
        message: 'Service provider not found' 
      });
    }

    res.json({
      success: true,
      data: provider
    });
  } catch (error) {
    console.error('Error updating provider:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating service provider',
      error: error.message 
    });
  }
});

// @route   DELETE /api/providers/:id
// @desc    Delete service provider
// @access  Admin
router.delete('/:id', async (req, res) => {
  try {
    const provider = await ServiceProvider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({ 
        success: false, 
        message: 'Service provider not found' 
      });
    }

    res.json({
      success: true,
      message: 'Service provider deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting provider:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting service provider',
      error: error.message 
    });
  }
});

module.exports = router;
