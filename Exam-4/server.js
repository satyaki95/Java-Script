require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db.config");
const productRouter = require("./src/routes/product.route");
const app = express();
const PORT = process.env.PORT;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1", productRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/api/v1`);
});
