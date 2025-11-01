const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const ServiceProvider = require('../models/ServiceProvider');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Public
router.post('/', async (req, res) => {
  try {
    const {
      user,
      serviceProvider,
      serviceType,
      bookingDate,
      startTime,
      endTime,
      duration,
      patientDetails,
      address,
      notes
    } = req.body;

    // Validate service provider exists and is available
    const provider = await ServiceProvider.findById(serviceProvider);
    if (!provider) {
      return res.status(404).json({ 
        success: false, 
        message: 'Service provider not found' 
      });
    }

    if (!provider.availability) {
      return res.status(400).json({ 
        success: false, 
        message: 'Service provider is not available' 
      });
    }

    // Calculate total cost
    const totalCost = provider.hourlyRate * duration;

    const booking = new Booking({
      user,
      serviceProvider,
      serviceType,
      bookingDate,
      startTime,
      endTime,
      duration,
      totalCost,
      patientDetails,
      address,
      notes
    });

    await booking.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate('serviceProvider')
      .populate('user', '-password');

    res.status(201).json({
      success: true,
      data: populatedBooking
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating booking',
      error: error.message 
    });
  }
});

// @route   GET /api/bookings
// @desc    Get all bookings (with filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { userId, status, serviceType } = req.query;
    const filter = {};

    if (userId) filter.user = userId;
    if (status) filter.status = status;
    if (serviceType) filter.serviceType = serviceType;

    const bookings = await Booking.find(filter)
      .populate('serviceProvider')
      .populate('user', '-password')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching bookings',
      error: error.message 
    });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('serviceProvider')
      .populate('user', '-password');

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching booking',
      error: error.message 
    });
  }
});

// @route   PUT /api/bookings/:id
// @desc    Update booking
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('serviceProvider').populate('user', '-password');

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating booking',
      error: error.message 
    });
  }
});

// @route   DELETE /api/bookings/:id
// @desc    Cancel booking
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error cancelling booking',
      error: error.message 
    });
  }
});

module.exports = router;
