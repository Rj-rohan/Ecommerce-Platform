import { useState, useEffect } from 'react'
import {
  getProducts, getCategories, createProduct, updateProduct,
  deleteProduct, createCategory, deleteCategory, updateOrderStatus
} from '../api/services'
import toast from 'react-hot-toast'
import api from '../api/axios'

const EMPTY_PRODUCT = { name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' }

export default function Admin() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [orders, setOrders] = useState([])
  const [tab, setTab] = useState('products')
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [editId, setEditId] = useState(null)
  const [catName, setCatName] = useState('')
  const [catDesc, setCatDesc] = useState('')

  useEffect(() => {
    loadAll()
  }, [])

  const loadAll = async () => {
    const [p, c, o] = await Promise.all([
      getProducts(),
      getCategories(),
      api.get('/orders').catch(() => ({ data: [] })),
    ])
    setProducts(p.data)
    setCategories(c.data)
    setOrders(o.data)
  }

  const handleProductSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock), categoryId: parseInt(form.categoryId) }
      if (editId) {
        await updateProduct(editId, payload)
        toast.success('Product updated')
      } else {
        await createProduct(payload)
        toast.success('Product created')
      }
      setForm(EMPTY_PRODUCT)
      setEditId(null)
      const res = await getProducts()
      setProducts(res.data)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    }
  }

  const handleEdit = (p) => {
    setForm({ name: p.name, description: p.description || '', price: p.price, stock: p.stock, imageUrl: p.imageUrl || '', categoryId: p.category?.id || '' })
    setEditId(p.id)
    setTab('products')
  }

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      setProducts(products.filter((p) => p.id !== id))
      toast.success('Deleted')
    } catch {
      toast.error('Failed to delete')
    }
  }

  const handleCreateCategory = async (e) => {
    e.preventDefault()
    try {
      await createCategory({ name: catName, description: catDesc })
      toast.success('Category created')
      setCatName('')
      setCatDesc('')
      const res = await getCategories()
      setCategories(res.data)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    }
  }

  const handleDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return
    try {
      await deleteCategory(id)
      setCategories(categories.filter((c) => c.id !== id))
      toast.success('Deleted')
    } catch {
      toast.error('Failed to delete')
    }
  }

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, status)
      setOrders(orders.map((o) => o.id === orderId ? { ...o, status } : o))
      toast.success('Status updated')
    } catch {
      toast.error('Failed')
    }
  }

  return (
    <div className="page">
      <h2>Admin Panel</h2>
      <div className="tabs">
        {['products', 'categories', 'orders'].map((t) => (
          <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'products' && (
        <div className="admin-section">
          <form onSubmit={handleProductSubmit} className="admin-form">
            <h3>{editId ? 'Edit Product' : 'Add Product'}</h3>
            <input placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input placeholder="Price" type="number" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <input placeholder="Stock" type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
            <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="">Select Category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button>
              {editId && <button type="button" onClick={() => { setForm(EMPTY_PRODUCT); setEditId(null) }}>Cancel</button>}
            </div>
          </form>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>₹{p.price}</td>
                    <td>{p.stock}</td>
                    <td>{p.category?.name}</td>
                    <td>
                      <button onClick={() => handleEdit(p)}>Edit</button>
                      <button className="btn-danger" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'categories' && (
        <div className="admin-section">
          <form onSubmit={handleCreateCategory} className="admin-form">
            <h3>Add Category</h3>
            <input placeholder="Category Name" required value={catName} onChange={(e) => setCatName(e.target.value)} />
            <input placeholder="Description" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} />
            <button type="submit" className="btn-primary">Create</button>
          </form>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.description}</td>
                    <td><button className="btn-danger" onClick={() => handleDeleteCategory(c.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="admin-section">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>ID</th><th>User</th><th>Total</th><th>Address</th><th>Status</th></tr></thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>#{o.id}</td>
                    <td>{o.user?.email}</td>
                    <td>₹{o.totalAmount}</td>
                    <td>{o.shippingAddress}</td>
                    <td>
                      <select value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)}>
                        {['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
