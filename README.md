# Floralis - E-commerce Cosmetics Website

A full-stack e-commerce platform for cosmetics and skincare products built with React and MongoDB.

## Features

- 🛍️ Browse products by category (Cleansers, Moisturizers, Serums, Bodycare, Eyes, Face, Lips, Fragrance)
- 🛒 Shopping cart functionality
- 👤 User authentication (Customer, Employee, Admin roles)
- 📦 Order management
- ⭐ Product reviews
- 🔐 Secure JWT authentication
- 📱 Responsive design

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Context API for state management
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

### 1. Install MongoDB

**Windows:**
- Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Install and start MongoDB service

### 2. Clone and Install Dependencies

```bash
# Install all dependencies (frontend and backend)
npm run install-all
```

Or manually:
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Environment Configuration

The backend `.env` file is already configured with default values in `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/floralis
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` in production!

### 4. Seed the Database

Populate the database with sample products and create an admin user:

```bash
cd backend
npm run seed
cd ..
```

This will create:
- 50+ sample products across all categories
- Admin user (username: `admin`, password: `admin123`)

## Running the Application

### Option 1: Run Both Frontend and Backend Simultaneously

```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend on http://localhost:5000

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

## Default Users

After seeding:
- **Admin:** username: `admin`, password: `admin123`

## Development Scripts

```bash
npm start              # Start frontend only
npm run build         # Build for production
npm run dev           # Run frontend + backend concurrently
npm run server        # Run backend only
npm run install-all   # Install all dependencies
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Verify connection string in `backend/.env`

### Port Already in Use
- Frontend (3000): Change in React or kill the process
- Backend (5000): Change PORT in `backend/.env`

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
