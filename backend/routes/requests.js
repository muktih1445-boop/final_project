const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Request = require('../models/Request');
const Product = require('../models/Product');
const { authenticate, isBuyer } = require('../middleware/auth');

// @route   POST /api/requests
// @desc    Create a new request (buyer)
// @access  Private (Buyer)
router.post('/', authenticate, isBuyer, [
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('quantityNeeded').isFloat({ min: 0 }).withMessage('Quantity must be a positive number'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { productId, quantityNeeded } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if product is available
    if (product.status !== 'active' || !product.isApproved) {
      return res.status(400).json({ message: 'Product is not available' });
    }

    // Create request
    const request = new Request({
      buyer: req.user._id,
      buyerName: req.user.name,
      buyerPhone: req.user.phone,
      buyerEmail: req.user.email,
      product: productId,
      cerealType: product.cerealType,
      quantityNeeded: parseFloat(quantityNeeded),
    });

    await request.save();
    await request.populate('product', 'farmerName farmerPhone cerealType location quantity');

    res.status(201).json(request);
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/requests/buyer/my-requests
// @desc    Get all requests by logged-in buyer
// @access  Private (Buyer)
router.get('/buyer/my-requests', authenticate, isBuyer, async (req, res) => {
  try {
    const requests = await Request.find({ buyer: req.user._id })
      .populate('product', 'farmerName farmerPhone cerealType location quantity imageUrl')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    console.error('Get buyer requests error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/requests/farmer/my-product-requests
// @desc    Get all requests for farmer's products
// @access  Private (Farmer)
router.get('/farmer/my-product-requests', authenticate, async (req, res) => {
  try {
    // Get all products by this farmer
    const products = await Product.find({ farmer: req.user._id });
    const productIds = products.map(p => p._id);

    // Get all requests for these products
    const requests = await Request.find({ product: { $in: productIds } })
      .populate('product', 'cerealType location quantity imageUrl')
      .populate('buyer', 'name phone email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    console.error('Get farmer requests error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/requests/:id/status
// @desc    Update request status (farmer can accept/reject)
// @access  Private (Farmer)
router.put('/:id/status', authenticate, [
  body('status').isIn(['accepted', 'rejected', 'completed']).withMessage('Invalid status'),
  body('farmerResponse').optional().trim(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const request = await Request.findById(req.params.id).populate('product');
    
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if the product belongs to the farmer
    if (request.product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this request' });
    }

    request.status = req.body.status;
    if (req.body.farmerResponse) {
      request.farmerResponse = req.body.farmerResponse;
    }

    await request.save();
    await request.populate('product', 'farmerName farmerPhone cerealType location quantity');
    await request.populate('buyer', 'name phone email');

    res.json(request);
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

