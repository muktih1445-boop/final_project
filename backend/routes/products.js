const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { authenticate, isFarmer } = require('../middleware/auth');
const { upload, uploadToCloudinary } = require('../config/cloudinary');

// @route   GET /api/products
// @desc    Get all products (public, with optional filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { cerealType, location, minQuantity, status } = req.query;
    
    const filter = { isApproved: true, status: 'active' };
    
    if (cerealType) filter.cerealType = cerealType;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (minQuantity) filter.quantity = { $gte: parseInt(minQuantity) };
    if (status) filter.status = status;

    const products = await Product.find(filter)
      .populate('farmer', 'name phone')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'name phone location');
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/products
// @desc    Create a new product (farmer only)
// @access  Private (Farmer)
router.post('/', authenticate, isFarmer, upload.single('image'), [
  body('cerealType').isIn(['teff', 'wheat', 'barley', 'maize', 'sorghum', 'beans', 'chickpeas', 'lentils', 'millet', 'rice']).withMessage('Invalid cereal type'),
  body('quantity').isFloat({ min: 0 }).withMessage('Quantity must be a positive number'),
  body('location').trim().notEmpty().withMessage('Location is required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { cerealType, quantity, location } = req.body;
    let imageUrl = '';
    let imagePublicId = '';

    // Upload image to Cloudinary if provided
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        imageUrl = result.secure_url;
        imagePublicId = result.public_id;
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        return res.status(500).json({ message: 'Image upload failed', error: uploadError.message });
      }
    }

    const product = new Product({
      farmer: req.user._id,
      farmerName: req.user.name,
      farmerPhone: req.user.phone,
      cerealType,
      quantity: parseFloat(quantity),
      location,
      imageUrl,
      imagePublicId,
      isApproved: false, // Requires admin approval
    });

    await product.save();
    await product.populate('farmer', 'name phone');

    res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/products/farmer/my-products
// @desc    Get all products by logged-in farmer
// @access  Private (Farmer)
router.get('/farmer/my-products', authenticate, isFarmer, async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch (error) {
    console.error('Get farmer products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product (farmer only, own products)
// @access  Private (Farmer)
router.put('/:id', authenticate, isFarmer, upload.single('image'), [
  body('cerealType').optional().isIn(['teff', 'wheat', 'barley', 'maize', 'sorghum', 'beans', 'chickpeas', 'lentils', 'millet', 'rice']).withMessage('Invalid cereal type'),
  body('quantity').optional().isFloat({ min: 0 }).withMessage('Quantity must be a positive number'),
  body('location').optional().trim().notEmpty().withMessage('Location cannot be empty'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if product belongs to the farmer
    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    // Update fields
    if (req.body.cerealType) product.cerealType = req.body.cerealType;
    if (req.body.quantity) product.quantity = parseFloat(req.body.quantity);
    if (req.body.location) product.location = req.body.location;
    if (req.body.status) product.status = req.body.status;

    // Handle image update
    if (req.file) {
      // Delete old image from Cloudinary if exists
      if (product.imagePublicId) {
        try {
          await require('../config/cloudinary').cloudinary.uploader.destroy(product.imagePublicId);
        } catch (deleteError) {
          console.error('Error deleting old image:', deleteError);
        }
      }

      // Upload new image
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        product.imageUrl = result.secure_url;
        product.imagePublicId = result.public_id;
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        return res.status(500).json({ message: 'Image upload failed', error: uploadError.message });
      }
    }

    // Reset approval status if product was edited
    product.isApproved = false;

    await product.save();
    await product.populate('farmer', 'name phone');

    res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (farmer only, own products)
// @access  Private (Farmer)
router.delete('/:id', authenticate, isFarmer, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if product belongs to the farmer
    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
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

module.exports = router;

