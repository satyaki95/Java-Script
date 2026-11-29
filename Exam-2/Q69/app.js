import { products, searchProducts } from "./products.js";
import { addToCart, removeFromCart, calculateCartTotal } from "./cart.js";

const cart = [];
const productsElement = document.getElementById("products");
const cartElement = document.getElementById("cart");
const totalElement = document.getElementById("total");

function renderProducts(items) {
  productsElement.replaceChildren();
  items.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = `${product.name} - ${product.price} `;
    const button = document.createElement("button");
    button.textContent = "Add";
    button.addEventListener("click", () => {
      addToCart(cart, product);
      renderCart();
    });
    item.append(button);
    productsElement.append(item);
  });
}

function renderCart() {
  cartElement.replaceChildren();
  cart.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = `${product.name} x ${product.quantity} `;
    const button = document.createElement("button");
    button.textContent = "Remove";
    button.addEventListener("click", () => {
      const updatedCart = removeFromCart(cart, product.id);
      cart.splice(0, cart.length, ...updatedCart);
      renderCart();
    });
    item.append(button);
    cartElement.append(item);
  });
  totalElement.textContent = `Total: ${calculateCartTotal(cart)}`;
}

document.getElementById("search").addEventListener("input", (event) => {
  renderProducts(searchProducts(event.target.value));
});

renderProducts(products);
renderCart();
