export function searchProducts(products, query) {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) =>
    product.name.toLowerCase().includes(normalized),
  );
}

export function filterProducts(products, category) {
  if (!category) return products;
  return products.filter((product) => product.category === category);
}

export function addProduct(products, product) {
  const newProduct = { ...product, id: Date.now() };
  return [...products, newProduct];
}

export function updateProduct(products, id, changes) {
  return products.map((product) =>
    product.id === id ? { ...product, ...changes } : product,
  );
}

export function deleteProduct(products, id) {
  return products.filter((product) => product.id !== id);
}
