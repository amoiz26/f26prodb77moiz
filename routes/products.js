
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const productController = require('../controllers/products');

// LAB 13 - PART 4: Check authentication
const secured = (req, res, next) => {
  if (req.user) {
    return next();
  }

  res.redirect('/login');
};

// GET all products as JSON
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Display all products on a webpage
router.get('/view', async (req, res) => {
  try {
    const products = await Product.find();
    res.render('products', {
      title: 'Products from MongoDB',
      products: products
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Display all products using the controller
router.get('/all', productController.product_view_all_Page);
router.get('/products', productController.product_view_all_Page);

// LAB 13 BONUS: Protect product creation through API
router.post('/', secured, async (req, res) => {
  try {
    const newProduct = new Product({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Lab 12 - Display details of one product
router.get('/detail/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).send('Product not found');
    }

    res.render('product_detail', {
      title: 'Product Details',
      product: product
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// LAB 13 BONUS: Protected Create Product page
router.get('/create', secured, function(req, res) {
  res.render('product_create', {
    title: 'Create Product'
  });
});

// LAB 13 BONUS: Protected Create Product submission
router.post('/create', secured, async function(req, res) {
  try {
    const newProduct = new Product({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category
    });

    await newProduct.save();
    res.redirect('/products/detail/' + newProduct._id);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// LAB 13 PART 4: Protected Update Product page
router.get('/update/:id', secured, async function(req, res) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).send('Product not found');
    }

    res.render('product_update', {
      title: 'Update Product',
      product: product
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// LAB 13 PART 4: Protected Update Product submission
router.post('/update/:id', secured, async function(req, res) {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        price: req.body.price,
        category: req.body.category
      },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).send('Product not found');
    }

    res.redirect('/products/detail/' + updatedProduct._id);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// LAB 13 BONUS: Protected Delete Product page
router.get('/delete/:id', secured, async function(req, res) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).send('Product not found');
    }

    res.render('product_delete', {
      title: 'Delete Product',
      product: product
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// LAB 13 BONUS: Protected Delete Product submission
router.post('/delete/:id', secured, async function(req, res) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProduct) {
      return res.status(404).send('Product not found');
    }

    res.redirect('/products/view');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
