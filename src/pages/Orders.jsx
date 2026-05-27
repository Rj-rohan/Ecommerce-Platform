import { useEffect, useState } from 'react'
import { getMyOrders } from '../api/services'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  PENDING: '#f59e0b',
  CONFIRMED: '#3b82f6',
  SHIPPED: '#8b5cf6',
  DELIVERED: '#10b981',
  CANCELLED: '#ef4444',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyOrders()
      .then((r) => setOrders(r.data))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page loading">Loading...</div>

  if (orders.length === 0) {
    return <div className="page"><div className="empty">No orders yet</div></div>
  }

  return (
    <div className="page">
      <h2>My Orders</h2>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <span>Order #{order.id}</span>
              <span className="order-status" style={{ color: STATUS_COLORS[order.status] }}>
                {order.status}
              </span>
              <span>₹{order.totalAmount}</span>
            </div>
            <p className="order-address">📍 {order.shippingAddress}</p>
            <div className="order-items">
              {order.items?.map((item) => (
                <div key={item.id} className="order-item-row">
                  <span>{item.product?.name}</span>
                  <span>x{item.quantity}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
