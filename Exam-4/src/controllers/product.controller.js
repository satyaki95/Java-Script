const product = require("../models/product.model");

class productController {
  //Create Product
  async createProduct(req, res) {
    try {
      const {
        name,
        description,
        shortDescription,
        brand,
        category,
        price,
        discountPrice,
        currency,
        variants,
        tags,
        status,
      } = req.body;

      if (
        !name ||
        !shortDescription ||
        !brand ||
        !category ||
        !price ||
        !currency
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Name, shortDescription, brand, category, price, and currency are required fields.",
        });
      }

      const newProduct = new product({
        name,
        description,
        shortDescription,
        brand,
        category,
        price,
        discountPrice,
        currency,
        variants,
        tags,
        status,
      });

      const savedProduct = await newProduct.save();
      res.status(201).json({ success: true, data: savedProduct });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  //Get All Products
  async getAllProducts(req, res) {
    try {
      const products = await product.find({ isDeleted: false });
      res.status(200).json({
        success: true,
        data: { count: products.length, products },
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  //Get Product By Id
  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const productData = await product.findOne({ _id: id, isDeleted: false });

      if (!productData) {
        return res
          .status(404)
          .json({ success: false, message: "Product not found" });
      }

      res.status(200).json({ success: true, data: productData });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  //Update Product
  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedProduct = await product.findByIdAndUpdate(id, updateData, {
        new: true,
      });

      if (!updatedProduct) {
        return res
          .status(404)
          .json({ success: false, message: "Product not found" });
      }

      res.status(200).json({ success: true, data: updatedProduct });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  //Delete Product
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      const deletedProduct = await product.findOne({
        _id: id,
        isDeleted: false,
      });

      if (!deletedProduct) {
        return res
          .status(404)
          .json({ success: false, message: "Product not found" });
      }

      deletedProduct.isDeleted = true;
      await deletedProduct.save();

      res.status(200).json({ success: true, data: deletedProduct });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  //Search Products
  async searchProducts(req, res) {
    try {
      const { brand, category, price } = req.query;
      const searchItem = { isDeleted: false };

      if (brand) {
        searchItem.brand = { $regex: brand, $options: "i" };
      }

      if (category) {
        searchItem.category = { $regex: category, $options: "i" };
      }

      if (price) {
        searchItem.price = { $eq: price };
      }

      const products = await product.find(searchItem);
      res.status(200).json({
        success: true,
        data: { count: products.length, products },
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new productController();
