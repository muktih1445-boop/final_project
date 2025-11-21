# Deployment Guide

This guide will help you deploy the Farmer-Buyer Marketplace application to production.

## Prerequisites

- GitHub account
- Render account (for backend)
- Vercel account (for frontend)
- MongoDB Atlas account
- Cloudinary account

## Step 1: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for all IPs in development)
5. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/farmer-marketplace`

## Step 2: Set Up Cloudinary

1. Go to [Cloudinary](https://cloudinary.com)
2. Sign up for a free account
3. Go to Dashboard and copy:
   - Cloud Name
   - API Key
   - API Secret

## Step 3: Deploy Backend to Render

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: farmer-marketplace-backend
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: (leave empty)

6. Add Environment Variables:
   ```
   PORT=5000
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=your-super-secret-jwt-key
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   NODE_ENV=production
   ```

7. Click "Create Web Service"
8. Wait for deployment to complete
9. Copy your backend URL (e.g., `https://farmer-marketplace-backend.onrender.com`)

## Step 4: Deploy Frontend to Vercel

### Option A: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

3. Login to Vercel:
   ```bash
   vercel login
   ```

4. Deploy:
   ```bash
   vercel
   ```

5. Follow the prompts and set environment variables if needed

### Option B: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variables:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

6. Click "Deploy"

## Step 5: Update Frontend API URL

After deploying the backend, update the frontend to use the production API URL:

1. In `frontend/vite.config.js`, update the proxy target (for development)
2. Or set `VITE_API_URL` environment variable in Vercel
3. Update axios base URL in `frontend/src/context/AuthContext.jsx` if needed:

```javascript
// Add this if you need to change the base URL
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

## Step 6: Create Admin User

After deployment, create an admin user:

1. SSH into your Render instance or use Render Shell
2. Or run the script locally pointing to production MongoDB:

```bash
cd backend
node scripts/create-admin.js
```

Make sure your `.env` has the production MongoDB URI.

## Step 7: Test Deployment

1. Visit your frontend URL
2. Test registration for both farmers and buyers
3. Test product listing
4. Test admin login and approval workflow

## Troubleshooting

### Backend Issues

- **CORS Errors**: Make sure CORS is configured in `backend/server.js`
- **Database Connection**: Verify MongoDB Atlas IP whitelist
- **Image Upload**: Check Cloudinary credentials

### Frontend Issues

- **API Calls Failing**: Check if `VITE_API_URL` is set correctly
- **Build Errors**: Check Node version compatibility
- **Routing Issues**: Ensure Vercel rewrites are configured for SPA

### Vercel Configuration for SPA

Create `vercel.json` in frontend directory:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Environment Variables Summary

### Backend (Render)
- `PORT`: 5000
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Random secret string
- `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Your Cloudinary API key
- `CLOUDINARY_API_SECRET`: Your Cloudinary API secret
- `NODE_ENV`: production

### Frontend (Vercel)
- `VITE_API_URL`: Your Render backend URL

## Monitoring

- **Render**: Check logs in Render dashboard
- **Vercel**: Check logs in Vercel dashboard
- **MongoDB Atlas**: Monitor database usage
- **Cloudinary**: Monitor storage and bandwidth

## Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT secret
- [ ] Enable MongoDB Atlas IP whitelist
- [ ] Use HTTPS (automatic with Render/Vercel)
- [ ] Set proper CORS origins
- [ ] Review Cloudinary security settings

## Cost Estimation

### Free Tier Limits:
- **Render**: 750 hours/month (enough for one service)
- **Vercel**: Unlimited for personal projects
- **MongoDB Atlas**: 512MB storage
- **Cloudinary**: 25GB storage, 25GB bandwidth/month

For production with higher traffic, consider paid plans.

## Support

If you encounter issues:
1. Check application logs in Render/Vercel
2. Verify all environment variables are set
3. Test API endpoints directly using Postman/curl
4. Check MongoDB Atlas connection status
5. Verify Cloudinary credentials

