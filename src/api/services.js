import api from './axios'

// Auth
export const register = (data) => api.post('/auth/register', data)
export const login = (data) => api.post('/auth/login', data)

// Categories
export const getCategories = () => api.get('/categories')
export const createCategory = (data) => api.post('/categories', data)
export const deleteCategory = (id) => api.delete(`/categories/${id}`)

// Products
export const getProducts = () => api.get('/products')
export const getProductById = (id) => api.get(`/products/${id}`)
export const getProductsByCategory = (id) => api.get(`/products/category/${id}`)
export const searchProducts = (name) => api.get(`/products/search?name=${name}`)
export const createProduct = (data) => api.post('/products', data)
export const updateProduct = (id, data) => api.put(`/products/${id}`, data)
export const deleteProduct = (id) => api.delete(`/products/${id}`)

// Cart
export const getCart = () => api.get('/cart')
export const addToCart = (data) => api.post('/cart/items', data)
export const updateCartItem = (itemId, quantity) => api.put(`/cart/items/${itemId}?quantity=${quantity}`)
export const removeCartItem = (itemId) => api.delete(`/cart/items/${itemId}`)

// Orders
export const placeOrder = (data) => api.post('/orders', data)
export const getMyOrders = () => api.get('/orders')
export const getOrderById = (id) => api.get(`/orders/${id}`)
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status?status=${status}`)
