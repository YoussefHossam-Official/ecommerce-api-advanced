# E-commerce API 

Tech: Node.js, Express, MongoDB, JWT, RBAC

Features:
- Users: register/login, roles (user/admin)
- Categories & Products (CRUD by admin)
- Product search (text), filtering (category, price range), pagination, sorting
- Cart per user (add/update/clear)
- Orders: create from cart, list orders, order details
- Basic authorization (admin vs user)


Key endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/products?q=&category=&minPrice=&maxPrice=&page=&limit=
- POST /api/products  (admin)
- POST /api/cart/add  (user)
- POST /api/orders  (user)
