# Quick Start Guide

Get the Farmer-Buyer Marketplace up and running in minutes!

## Prerequisites

- Node.js 16+ installed
- MongoDB running (local or Atlas)
- Cloudinary account (free tier works)

## Step 1: Clone and Setup

```bash
# Navigate to project directory
cd "Final Project"
```

## Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# - MONGODB_URI (local: mongodb://localhost:27017/farmer-marketplace)
# - JWT_SECRET (any random string)
# - Cloudinary credentials (from cloudinary.com dashboard)
```

## Step 3: Start MongoDB

If using local MongoDB:
```bash
# Make sure MongoDB is running
# On Windows: Start MongoDB service
# On Mac/Linux: mongod
```

Or use MongoDB Atlas (cloud) - just update MONGODB_URI in .env

## Step 4: Create Admin User

```bash
# From backend directory
node scripts/create-admin.js
```

This creates an admin with:
- Phone: `1234567890`
- Password: `admin123`

**Change this password after first login!**

## Step 5: Start Backend Server

```bash
# From backend directory
npm run dev
```

Backend will run on `http://localhost:5000`

## Step 6: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## Step 7: Test the Application

1. **Open browser**: `http://localhost:3000`

2. **Register as Farmer**:
   - Click "Farmer Login" → "create a new account"
   - Fill in: Name, Phone, Location, Password
   - Login and go to Dashboard
   - Add a product with photo

3. **Register as Buyer**:
   - Click "Buyer Login" → "create a new account"
   - Fill in: Name, Phone, Email, Password
   - Login and browse products
   - Submit a purchase request

4. **Admin Login**:
   - Go to `/admin/login`
   - Phone: `1234567890`, Password: `admin123`
   - Approve products, view analytics

## Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify .env file exists and has correct values
- Check port 5000 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

### Image upload fails
- Check Cloudinary credentials in .env
- Verify Cloudinary account is active
- Check file size (max 5MB)

### Database connection error
- Verify MongoDB URI is correct
- Check MongoDB is running
- For Atlas: verify IP is whitelisted

## Next Steps

- Read full [README.md](README.md) for detailed documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Customize the UI and add more features!

## Default Credentials

**Admin:**
- Phone: `1234567890`
- Password: `admin123`

**Note:** Create your own farmer and buyer accounts through the registration pages.

## Support

If you encounter issues:
1. Check all environment variables are set
2. Verify MongoDB connection
3. Check Cloudinary credentials
4. Review console logs for errors

Happy coding! 🌾

