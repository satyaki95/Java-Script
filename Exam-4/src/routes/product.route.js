const express = require("express");

const productRouter = express.Router();
const productController = require("../controllers/product.controller");

productRouter.post("/products", productController.createProduct);
productRouter.get("/products", productController.getAllProducts);
productRouter.get("/products/search", productController.searchProducts);
productRouter.get("/products/:id", productController.getProductById);
productRouter.put("/products/:id", productController.updateProduct);
productRouter.delete("/products/:id", productController.deleteProduct);

module.exports = productRouter;
