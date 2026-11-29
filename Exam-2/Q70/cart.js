export function addToCart(cart, product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity++;
    return [...cart];
  }
  return [...cart, { ...product, quantity: 1 }];
}

export function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export function changeCartQuantity(cart, productId, quantity) {
  if (quantity < 1) return removeFromCart(cart, productId);
  return cart.map((item) =>
    item.id === productId ? { ...item, quantity } : item,
  );
}

export function calculateSubtotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function calculateDiscount(subtotal) {
  return subtotal >= 10000 ? subtotal * 0.1 : 0;
}

export function calculateTotal(cart) {
  const subtotal = calculateSubtotal(cart);
  return subtotal - calculateDiscount(subtotal);
}
