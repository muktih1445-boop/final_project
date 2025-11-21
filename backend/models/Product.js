const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  farmerName: {
    type: String,
    required: true,
  },
  farmerPhone: {
    type: String,
    required: true,
  },
  cerealType: {
    type: String,
    required: true,
    enum: ['teff', 'wheat', 'barley', 'maize', 'sorghum', 'beans', 'chickpeas', 'lentils', 'millet', 'rice'],
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  location: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: '',
  },
  imagePublicId: {
    type: String,
    default: '',
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'inactive'],
    default: 'active',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);

