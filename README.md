# 🛒 Ecommerce Platform

A full-stack ecommerce platform built with **Spring Boot** (backend) and **React + Vite** (frontend).

---

## 📁 Project Structure

```
ecomm/                        # Spring Boot Backend
ecomm-frontend/               # React Vite Frontend
```

---

## ⚙️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Spring Boot 3.2.5 | REST API framework |
| Spring Security + JWT | Authentication & Authorization |
| Spring Data JPA | ORM / Database layer |
| MySQL | Relational database |
| Lombok | Boilerplate reduction |
| Maven | Build tool |

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI library |
| Vite | Build tool & dev server |
| React Router DOM | Client-side routing |
| Axios | HTTP client |
| React Hot Toast | Notifications |

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL running locally

---

### 🔧 Backend Setup

**1. Create the database**
```sql
CREATE DATABASE ecommdb;
```

**2. Update credentials in `src/main/resources/application.properties`**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommdb?createDatabaseIfNotExist=true
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

**3. Run the backend**
```bash
cd ecomm
./mvnw spring-boot:run
```

Backend runs on `http://localhost:8080`

---

### 🎨 Frontend Setup

**1. Install dependencies**
```bash
cd ecomm-frontend
npm install
```

**2. Start the dev server**
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

> All `/api` requests are proxied to `http://localhost:8080` via Vite config — no CORS issues in development.

---

## 🔐 Authentication

JWT-based stateless authentication.

| Endpoint | Method | Access | Description |
|---|---|---|---|
| `/api/auth/register` | POST | Public | Register new user |
| `/api/auth/login` | POST | Public | Login and get JWT token |

**Register request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login response:**
```json
{
  "token": "<jwt_token>",
  "email": "john@example.com",
  "role": "USER"
}
```

---

## 📦 API Endpoints

### Categories
| Endpoint | Method | Access |
|---|---|---|
| `/api/categories` | GET | Public |
| `/api/categories/{id}` | GET | Public |
| `/api/categories` | POST | Admin |
| `/api/categories/{id}` | PUT | Admin |
| `/api/categories/{id}` | DELETE | Admin |

### Products
| Endpoint | Method | Access |
|---|---|---|
| `/api/products` | GET | Public |
| `/api/products/{id}` | GET | Public |
| `/api/products/category/{id}` | GET | Public |
| `/api/products/search?name=` | GET | Public |
| `/api/products` | POST | Admin |
| `/api/products/{id}` | PUT | Admin |
| `/api/products/{id}` | DELETE | Admin |

### Cart
| Endpoint | Method | Access |
|---|---|---|
| `/api/cart` | GET | Authenticated |
| `/api/cart/items` | POST | Authenticated |
| `/api/cart/items/{id}?quantity=` | PUT | Authenticated |
| `/api/cart/items/{id}` | DELETE | Authenticated |

### Orders
| Endpoint | Method | Access |
|---|---|---|
| `/api/orders` | POST | Authenticated |
| `/api/orders` | GET | Authenticated |
| `/api/orders/{id}` | GET | Authenticated |
| `/api/orders/{id}/status?status=` | PUT | Admin |

---

## 🗄️ Database Schema

```
users         → id, name, email, password, role
categories    → id, name, description
products      → id, name, description, price, stock, imageUrl, category_id
carts         → id, user_id
cart_items    → id, cart_id, product_id, quantity
orders        → id, user_id, totalAmount, status, shippingAddress, createdAt
order_items   → id, order_id, product_id, quantity, price
```

---

## 🖥️ Frontend Pages

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/products` | Product listing with search & filter | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/cart` | Shopping cart & checkout | Authenticated |
| `/orders` | My orders | Authenticated |
| `/admin` | Admin panel | Admin only |

---

## 🛡️ Roles

| Role | Permissions |
|---|---|
| `USER` | Browse products, manage cart, place & view own orders |
| `ADMIN` | All USER permissions + manage products, categories, update order status |

> First registered user gets `USER` role by default. To make an admin, update the role directly in the database:
> ```sql
> UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
> ```

---

## 📋 Order Status Flow

```
PENDING → CONFIRMED → SHIPPED → DELIVERED
                              ↘ CANCELLED
```

---

## 🌿 Git Branch Structure

| Branch | Contents |
|---|---|
| `main` | Spring Boot backend |
| `frontend` | React Vite frontend |

---

## 📸 Features

- ✅ JWT Authentication (register/login)
- ✅ Role-based access control (USER / ADMIN)
- ✅ Product listing with search and category filter
- ✅ Add to cart, update quantity, remove items
- ✅ Place order with shipping address
- ✅ Order history with status tracking
- ✅ Admin panel — manage products, categories, update order status
- ✅ Auto stock deduction on order placement
- ✅ Cart auto-clears after order is placed
- ✅ Global error handling with proper HTTP status codes
- ✅ Input validation on all endpoints
