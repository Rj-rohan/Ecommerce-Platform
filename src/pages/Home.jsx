import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to ECommerce</h1>
        <p>Discover amazing products at great prices</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/products')}>Shop Now</button>
          {!user && (
            <button className="btn-outline" onClick={() => navigate('/register')}>Get Started</button>
          )}
        </div>
      </div>
    </div>
  )
}
