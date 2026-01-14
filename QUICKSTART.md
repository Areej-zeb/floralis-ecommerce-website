# Quick Start Guide - Floralis E-commerce Website

## 🚀 Setup Steps

### 1. Make sure MongoDB is installed and running
```bash
# Check if MongoDB is running
mongod --version
```

If not installed, download from: https://www.mongodb.com/try/download/community

### 2. Install all dependencies
```bash
# From the floralis root directory
npm run install-all
```

### 3. Seed the database with sample products
```bash
cd backend
npm run seed
cd ..
```

**This creates:**
- 50+ products across 8 categories
- Admin user: username `admin`, password `admin123`

### 4. Start the application

**Option A - Run both together (Recommended):**
```bash
npm run dev
```

**Option B - Run separately:**

Terminal 1:
```bash
cd backend
npm run dev
```

Terminal 2:
```bash
npm start
```

### 5. Open your browser
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📋 Testing the Application

### As a Customer:
1. Click "Sign Up" and create an account
2. Browse products by category
3. Add items to cart
4. Checkout and place an order

### As an Employee:
1. Sign up at: http://localhost:3000/employee
2. Use Employee ID and password
3. Access Employee Portal to manage products

### As Admin:
1. Login with: username `admin`, password `admin123`
2. Access all features including product management

## 🛠️ Common Issues

**MongoDB not running:**
```bash
# Windows - Start MongoDB service
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

**Port 3000 or 5000 already in use:**
- Kill the process or change the port in .env (backend) or package.json (frontend)

**Can't connect to backend:**
- Ensure backend is running on port 5000
- Check console for errors

## 📁 Project Structure
```
floralis/
├── backend/           # Node.js + Express backend
│   ├── models/       # MongoDB schemas
│   ├── controllers/  # Business logic
│   ├── routes/       # API endpoints
│   └── server.js     # Entry point
└── src/              # React frontend
    ├── services/     # API calls
    └── components/   # React components
```

## 🔑 API Endpoints

**Authentication:**
- POST /api/auth/signup
- POST /api/auth/login
- POST /api/auth/employee/signup

**Products:**
- GET /api/products
- GET /api/products/category/:category
- POST /api/products (Employee/Admin)

**Orders:**
- POST /api/orders
- GET /api/orders/myorders

## 📝 Environment Variables

Backend (`backend/.env`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/floralis
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

## 🎯 Next Steps

1. Customize product categories
2. Add more products via Employee Portal
3. Test the complete shopping flow
4. Explore order management
5. Add product reviews

## 💡 Tips

- Products are automatically fetched from MongoDB on page load
- Cart data is stored in React Context
- Orders are saved to the database
- Employee portal allows CRUD operations on products

## 📞 Need Help?

Check the main README.md for detailed documentation.

Happy coding! 🎉
