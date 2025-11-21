# Farmer-Buyer Marketplace

A complete full-stack web application that connects farmers with buyers for cereal products trading.

## 🌾 Features

### For Farmers
- Create account and login
- List cereal products with photos
- Manage products (add, edit, delete)
- View dashboard with all listed products
- Receive and manage buyer requests

### For Buyers
- Create account and login
- Browse available cereal products
- Search and filter products by type, location, quantity
- View product details
- Submit purchase requests
- Track request status

### For Admins
- Approve or reject product listings
- View all products and requests
- Access analytics dashboard
- Manage platform content

## 🛠 Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Cloudinary** for image uploads
- **Multer** for file handling

### Frontend
- **React** 18
- **React Router** for navigation
- **TailwindCSS** for styling
- **Axios** for API calls
- **Context API** for state management
- **Vite** as build tool

## 📁 Project Structure

```
farmer-buyer-marketplace/
├── backend/
│   ├── config/
│   │   └── cloudinary.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Request.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── requests.js
│   │   └── admin.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Marketplace.jsx
│   │   │   ├── About.jsx
│   │   │   ├── FarmerLogin.jsx
│   │   │   ├── FarmerRegister.jsx
│   │   │   ├── FarmerDashboard.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   ├── EditProduct.jsx
│   │   │   ├── BuyerLogin.jsx
│   │   │   ├── BuyerRegister.jsx
│   │   │   ├── BuyerBrowse.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── SubmitRequest.jsx
│   │   │   ├── MyRequests.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
   - MongoDB connection string
   - JWT secret key
   - Cloudinary credentials

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, defaults to localhost:5000):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🔐 Creating Admin User

To create an admin user, you can use MongoDB directly or create a script:

```javascript
// create-admin.js
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const admin = new User({
    name: 'Admin',
    phone: '1234567890',
    password: 'admin123',
    role: 'admin',
  });
  await admin.save();
  console.log('Admin user created');
  process.exit();
});
```

Run: `node create-admin.js`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all approved products (public)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (farmer only)
- `PUT /api/products/:id` - Update product (farmer only)
- `DELETE /api/products/:id` - Delete product (farmer only)
- `GET /api/products/farmer/my-products` - Get farmer's products

### Requests
- `POST /api/requests` - Create request (buyer only)
- `GET /api/requests/buyer/my-requests` - Get buyer's requests
- `GET /api/requests/farmer/my-product-requests` - Get farmer's product requests
- `PUT /api/requests/:id/status` - Update request status (farmer only)

### Admin
- `GET /api/admin/products` - Get all products
- `PUT /api/admin/products/:id/approve` - Approve product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/requests` - Get all requests
- `GET /api/admin/analytics` - Get analytics

## 🚢 Deployment

### Backend (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variables in Render dashboard

### Frontend (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend directory
3. Run: `vercel`
4. Set environment variables if needed
5. Update API URL in frontend code for production

### Cloudinary

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your cloud name, API key, and API secret
3. Add credentials to backend `.env` file

### MongoDB Atlas

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## 🧪 Testing

### Manual Testing Workflow

1. **Register as Farmer**
   - Go to `/farmer/register`
   - Fill in details
   - Login and access dashboard

2. **Add Product**
   - Click "Add New Product"
   - Fill form and upload image
   - Product will be pending approval

3. **Register as Buyer**
   - Go to `/buyer/register`
   - Fill in details
   - Login and browse products

4. **Submit Request**
   - Browse products
   - Click on a product
   - Submit purchase request

5. **Admin Actions**
   - Login as admin
   - Approve products
   - View analytics

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected routes
- Input validation
- File upload restrictions

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for your needs.

## 📧 Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ for connecting farmers and buyers

