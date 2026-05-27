import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { updateCartItem, removeCartItem, placeOrder } from '../api/services'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Cart() {
  const { cart, fetchCart } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [placing, setPlacing] = useState(false)

  useEffect(() => { fetchCart() }, [])

  const handleUpdate = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity)
      await fetchCart()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Update failed')
    }
  }

  const handleRemove = async (itemId) => {
    try {
      await removeCartItem(itemId)
      await fetchCart()
      toast.success('Item removed')
    } catch {
      toast.error('Failed to remove')
    }
  }

  const handlePlaceOrder = async () => {
    if (!address.trim()) { toast.error('Enter shipping address'); return }
    setPlacing(true)
    try {
      await placeOrder({ shippingAddress: address })
      await fetchCart()
      toast.success('Order placed!')
      navigate('/orders')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Order failed')
    } finally {
      setPlacing(false)
    }
  }

  const total = cart?.items?.reduce((sum, i) => sum + i.product.price * i.quantity, 0) ?? 0

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="page">
        <div className="empty">
          <p>Your cart is empty</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>Shop Now</button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h2>Your Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              {item.product.imageUrl && <img src={item.product.imageUrl} alt={item.product.name} />}
              <div className="cart-item-info">
                <h4>{item.product.name}</h4>
                <p>₹{item.product.price}</p>
              </div>
              <div className="cart-item-actions">
                <button onClick={() => handleUpdate(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleUpdate(item.id, item.quantity + 1)}>+</button>
                <button className="btn-danger" onClick={() => handleRemove(item.id)}>Remove</button>
              </div>
              <span className="item-total">₹{(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <p>Total: <strong>₹{total.toFixed(2)}</strong></p>
          <textarea
            placeholder="Shipping address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={3}
          />
          <button className="btn-primary" onClick={handlePlaceOrder} disabled={placing}>
            {placing ? 'Placing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  )
}
