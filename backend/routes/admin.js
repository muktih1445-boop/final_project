const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Request = require('../models/Request');
const User = require('../models/User');
const { authenticate, isAdmin } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(isAdmin);

// @route   GET /api/admin/products
// @desc    Get all products (for admin approval)
// @access  Private (Admin)
router.get('/products', async (req, res) => {
  try {
    const { status, isApproved } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (isApproved !== undefined) filter.isApproved = isApproved === 'true';

    const products = await Product.find(filter)
      .populate('farmer', 'name phone location')
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch (error) {
    console.error('Get admin products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/admin/products/:id/approve
// @desc    Approve a product
// @access  Private (Admin)
router.put('/products/:id/approve', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.isApproved = true;
    await product.save();
    await product.populate('farmer', 'name phone location');

    res.json(product);
  } catch (error) {
    console.error('Approve product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/admin/products/:id
// @desc    Delete a product (admin)
// @access  Private (Admin)
router.delete('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete image from Cloudinary if exists
    if (product.imagePublicId) {
      try {
        await require('../config/cloudinary').cloudinary.uploader.destroy(product.imagePublicId);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }

    await product.deleteOne();

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/admin/requests
// @desc    Get all requests
// @access  Private (Admin)
router.get('/requests', async (req, res) => {
  try {
    const requests = await Request.find()
      .populate('product', 'farmerName farmerPhone cerealType location quantity imageUrl')
      .populate('buyer', 'name phone email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    console.error('Get admin requests error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/admin/analytics
// @desc    Get analytics data
// @access  Private (Admin)
router.get('/analytics', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const approvedProducts = await Product.countDocuments({ isApproved: true });
    const pendingProducts = await Product.countDocuments({ isApproved: false });
    const activeProducts = await Product.countDocuments({ status: 'active', isApproved: true });
    const totalRequests = await Request.countDocuments();
    const pendingRequests = await Request.countDocuments({ status: 'pending' });
    const totalFarmers = await User.countDocuments({ role: 'farmer' });
    const totalBuyers = await User.countDocuments({ role: 'buyer' });

    // Products by cereal type
    const productsByType = await Product.aggregate([
      { $match: { isApproved: true } },
      { $group: { _id: '$cerealType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      products: {
        total: totalProducts,
        approved: approvedProducts,
        pending: pendingProducts,
        active: activeProducts,
        byType: productsByType,
      },
      requests: {
        total: totalRequests,
        pending: pendingRequests,
      },
      users: {
        farmers: totalFarmers,
        buyers: totalBuyers,
      },
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

