
import { Router } from 'express';
import Product from '../models/Product.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

// GET ALL ACTIVE PRODUCTS
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ active: true })
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch products',
      error: error.message
    });
  }
});

// GET SINGLE PRODUCT
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      active: true
    });

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid product ID',
      error: error.message
    });
  }
});

// PRODUCT FIELDS
function fields(body) {
  const { name, description, price, category, image } = body;

  return {
    name,
    description,
    price,
    category,
    image
  };
}

// ADD SINGLE PRODUCT
router.post('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.create(fields(req.body));

    res.status(201).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to add product',
      error: error.message
    });
  }
});

// BULK ADD PRODUCTS (MAXIMUM 100)
router.post('/bulk', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: 'Please provide a non-empty products array'
      });
    }

    if (products.length > 100) {
      return res.status(400).json({
        message: 'Maximum 100 products allowed per upload'
      });
    }

    const newProducts = await Product.insertMany(
      products.map(fields),
      { ordered: true }
    );

    res.status(201).json({
      message: 'Products uploaded successfully',
      count: newProducts.length,
      products: newProducts
    });
  } catch (error) {
    res.status(400).json({
      message: 'Bulk upload failed',
      error: error.message
    });
  }
});

// UPDATE PRODUCT
router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, active: true },
      fields(req.body),
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({
      message: 'Failed to update product',
      error: error.message
    });
  }
});

// ARCHIVE PRODUCT
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, active: true },
      { active: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json({
      message: 'Product archived'
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to archive product',
      error: error.message
    });
  }
});

export default router;
