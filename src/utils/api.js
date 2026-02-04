const API_BASE = '/api';

async function request(path, opts = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  return res.json();
}

export async function getProducts() {
  return request('/products');
}

export async function getProduct(id) {
  return request(`/products/${id}`);
}

export async function deleteProduct(id) {
  return request(`/products/${id}`, { method: 'DELETE' });
}

export async function createCategory(name) {
  return request('/categories', { method: 'POST', body: JSON.stringify({ category_name: name }) });
}

export async function getCategories() {
  return request('/categories');
}

export async function updateCategory(id, name) {
  return request(`/categories/${id}`, { method: 'PUT', body: JSON.stringify({ category_name: name }) });
}

export async function deleteCategory(id) {
  return request(`/categories/${id}`, { method: 'DELETE' });
}

export async function ensureCategory(name) {
  const cats = await getCategories();
  const found = cats.find((c) => c.category_name === name);
  if (found) return found.category_id;
  const created = await createCategory(name);
  return created.category_id;
}

export async function createProduct(payload) {
  return request('/products', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateProduct(id, payload) {
  return request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export default { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getCategories, ensureCategory };
