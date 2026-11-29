export function addToCart(cart, product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  return cart;
}

export function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export function calculateCartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
