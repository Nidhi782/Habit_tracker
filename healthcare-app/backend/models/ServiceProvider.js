const mongoose = require('mongoose');

const serviceProviderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Please specify service type'],
    enum: ['nurse', 'caretaker', 'compounder']
  },
  qualification: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    required: true,
    min: 0
  },
  specialization: [String],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  availability: {
    type: Boolean,
    default: true
  },
  hourlyRate: {
    type: Number,
    required: true,
    min: 0
  },
  phone: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  workingHours: {
    start: String,
    end: String
  },
  languages: [String],
  certifications: [String],
  profileImage: {
    type: String,
    default: 'default-profile.jpg'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ServiceProvider', serviceProviderSchema);
