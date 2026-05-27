import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProducts, getCategories, getProductsByCategory, searchProducts, addToCart } from '../api/services'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Products() {
  const { user } = useAuth()
  const { fetchCart } = useCart()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCategories().then((r) => setCategories(r.data)).catch(() => {})
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await getProducts()
      setProducts(res.data)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!search.trim()) return fetchProducts()
    setLoading(true)
    try {
      const res = await searchProducts(search)
      setProducts(res.data)
      setSelectedCategory('')
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryFilter = async (categoryId) => {
    setSelectedCategory(categoryId)
    setSearch('')
    setLoading(true)
    try {
      const res = categoryId ? await getProductsByCategory(categoryId) : await getProducts()
      setProducts(res.data)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async (productId) => {
    if (!user) { navigate('/login'); return }
    try {
      await addToCart({ productId, quantity: 1 })
      await fetchCart()
      toast.success('Added to cart!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add')
    }
  }

  return (
    <div className="page">
      <div className="products-header">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text" placeholder="Search products..."
            value={search} onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <div className="category-filters">
          <button
            className={!selectedCategory ? 'active' : ''}
            onClick={() => handleCategoryFilter('')}
          >All</button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={selectedCategory == c.id ? 'active' : ''}
              onClick={() => handleCategoryFilter(c.id)}
            >{c.name}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : products.length === 0 ? (
        <div className="empty">No products found</div>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
              <div className="product-info">
                <h3>{p.name}</h3>
                <p className="product-desc">{p.description}</p>
                <div className="product-footer">
                  <span className="price">₹{p.price}</span>
                  <span className={`stock ${p.stock === 0 ? 'out' : ''}`}>
                    {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                  </span>
                </div>
                <button
                  onClick={() => handleAddToCart(p.id)}
                  disabled={p.stock === 0}
                  className="btn-primary"
                >Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
