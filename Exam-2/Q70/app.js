import { load, save } from "./storage.js";
import {
  searchProducts,
  filterProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "./products.js";
import {
  addToCart,
  removeFromCart,
  changeCartQuantity,
  calculateSubtotal,
  calculateDiscount,
  calculateTotal,
} from "./cart.js";

const defaultProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 5 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, stock: 12 },
  { id: 3, name: "Notebook", category: "Stationery", price: 120, stock: 30 },
];

let products = load("q70Products", defaultProducts);
let cart = load("q70Cart", []);
let editingId = null;

const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const message = document.getElementById("message");
const totals = document.getElementById("totals");
const invoice = document.getElementById("invoice");

function persist() {
  save("q70Products", products);
  save("q70Cart", cart);
}

function validateProduct(product) {
  if (!product.name.trim()) return "Product name is required.";
  if (!product.category.trim()) return "Category is required.";
  if (!Number.isFinite(product.price) || product.price <= 0) {
    return "Price must be greater than zero.";
  }
  if (!Number.isInteger(product.stock) || product.stock < 0) {
    return "Stock must be zero or a positive whole number.";
  }
  return "";
}

function renderProducts() {
  let visibleProducts = searchProducts(products, searchInput.value);
  visibleProducts = filterProducts(visibleProducts, categoryFilter.value);
  productList.replaceChildren();

  visibleProducts.forEach((product) => {
    const card = document.createElement("article");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: ${product.stock}</p>
    `;

    const addButton = document.createElement("button");
    addButton.textContent = "Add to Cart";
    addButton.disabled = product.stock < 1;
    addButton.addEventListener("click", () => {
      const cartItem = cart.find((item) => item.id === product.id);
      if (cartItem && cartItem.quantity >= product.stock) {
        message.textContent = "No more stock is available.";
        return;
      }
      cart = addToCart(cart, product);
      persist();
      renderCart();
    });

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      editingId = product.id;
      document.getElementById("name").value = product.name;
      document.getElementById("category").value = product.category;
      document.getElementById("price").value = product.price;
      document.getElementById("stock").value = product.stock;
      document.getElementById("saveProduct").textContent = "Update Product";
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      products = deleteProduct(products, product.id);
      cart = removeFromCart(cart, product.id);
      persist();
      renderProducts();
      renderCart();
    });

    card.append(addButton, editButton, deleteButton);
    productList.append(card);
  });
}

function renderCart() {
  cartList.replaceChildren();
  cart.forEach((item) => {
    const row = document.createElement("li");
    row.textContent = `${item.name} - ${item.price} x `;

    const quantityInput = document.createElement("input");
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.value = item.quantity;
    quantityInput.addEventListener("change", () => {
      const product = products.find((candidate) => candidate.id === item.id);
      const requestedQuantity = Number(quantityInput.value);
      if (requestedQuantity > product.stock) {
        quantityInput.value = item.quantity;
        message.textContent = "Quantity exceeds available stock.";
        return;
      }
      cart = changeCartQuantity(cart, item.id, requestedQuantity);
      persist();
      renderCart();
    });

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      cart = removeFromCart(cart, item.id);
      persist();
      renderCart();
    });

    row.append(quantityInput, " ", removeButton);
    cartList.append(row);
  });

  const subtotal = calculateSubtotal(cart);
  const discount = calculateDiscount(subtotal);
  totals.textContent = `Subtotal: ${subtotal} | Discount: ${discount} | Total: ${calculateTotal(cart)}`;
}

productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const product = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    price: Number(document.getElementById("price").value),
    stock: Number(document.getElementById("stock").value),
  };

  const error = validateProduct(product);
  if (error) {
    message.textContent = error;
    return;
  }

  if (editingId === null) {
    products = addProduct(products, product);
  } else {
    products = updateProduct(products, editingId, product);
    editingId = null;
  }

  persist();
  productForm.reset();
  document.getElementById("saveProduct").textContent = "Add Product";
  message.textContent = "Product saved.";
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    message.textContent = "Cart is empty.";
    return;
  }

  const subtotal = calculateSubtotal(cart);
  const discount = calculateDiscount(subtotal);
  invoice.innerHTML = `
    <h2>Invoice</h2>
    ${cart
      .map(
        (item) =>
          `<p>${item.name} x ${item.quantity} - ${item.price * item.quantity}</p>`,
      )
      .join("")}
    <p>Subtotal: ${subtotal}</p>
    <p>Discount: ${discount}</p>
    <h3>Total: ${calculateTotal(cart)}</h3>
  `;
});

renderProducts();
renderCart();
