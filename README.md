# Digital E-Commerce Frontend

A comprehensive digital e-commerce platform built with React + Vite, featuring both client-facing and admin interfaces for complete e-commerce management.

## 🚀 Features

### Authentication & Authorization

- JWT-based authentication with refresh tokens
- Role-based access control (Customer, Staff, Manager, Admin)
- Email verification & Password reset
- Protected routes with role permissions

### Multi-language Support

- Built-in i18n support (English & Vietnamese)
- Easy language switching

### Customer Features

- Browse products with reviews
- Shopping cart & checkout
- Order tracking
- Digital wallet with transactions
- Discount coupons
- Support ticket system

### Admin/Staff Features

- Dashboard with statistics
- Product management (CRUD)
- Order management
- User management
- Coupon management
- Ticket management
- Role-based permissions

### Payment Integration

- Digital wallet payments
- PayOS payment gateway
- Cash on delivery (COD)

## 📋 Prerequisites

- Node.js (v14 or higher)
- Backend API: [Digital-Ecommerce-BE](https://github.com/devnguyen0111/Digital-Ecommerce-BE)

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Start development server
npm run dev
```

## 📁 Project Structure

```
src/
├── components/     # Reusable components
├── pages/          # Page components (client & admin)
├── layouts/        # Layout components
├── services/       # API service layer
├── store/          # Redux store & slices
├── constants/      # API endpoints, roles, status
├── locales/        # i18n translations (EN/VI)
├── utils/          # Utility functions
└── App.jsx         # Main application
```

## 🔑 User Roles

- **Customer (user)**: Browse, purchase, track orders, use wallet, create tickets
- **Staff**: Manage products, update orders, respond to tickets
- **Manager**: Staff permissions + manage coupons, advanced reports
- **Admin**: Full system access + user management

## 🌐 API Integration

Integrates with [Digital-Ecommerce-BE](https://github.com/devnguyen0111/Digital-Ecommerce-BE)

API Base URL: `http://localhost:5000/api`

Response format:

```javascript
{
  success: true,
  message: "Success",
  data: {...},
  pagination: {...}  // for paginated responses
}
```

## 📝 Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📦 Key Dependencies

- React 18
- Vite
- React Router DOM
- Redux Toolkit
- Axios
- i18next (internationalization)
- jwt-decode
- date-fns

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 👤 Author

**devnguyen0111**

- GitHub: [@devnguyen0111](https://github.com/devnguyen0111)
- Backend: [Digital-Ecommerce-BE](https://github.com/devnguyen0111/Digital-Ecommerce-BE)

---

**Version**: 1.0.0  
**Last Updated**: February 2026
