# MongoDB Atlas Setup Guide - Step by Step

## Step 1: Go to MongoDB Atlas

1. Visit: **https://www.mongodb.com/cloud/atlas**
2. Click **"Try Free"** or **"Sign Up"** button (top right)

## Step 2: Create Your Account

1. You can sign up with:
   - **Email** (recommended)
   - **Google account**
   - **GitHub account**

2. Fill in:
   - First Name
   - Last Name
   - Email
   - Password

3. Accept terms and click **"Create your Atlas account"**

4. Verify your email if prompted

## Step 3: Choose Your Plan

1. You'll see pricing options
2. Select **"M0 FREE"** (Free Shared Cluster) - This is perfect for development
3. Click **"Create a deployment"** or **"Build a Database"**

## Step 4: Choose Cloud Provider & Region

1. **Cloud Provider**: Choose any (AWS, Google Cloud, or Azure)
   - AWS is most common
   
2. **Region**: 
   - Choose the region closest to you
   - Example: If you're in US, choose `us-east-1` or `us-west-2`
   - If you're in Europe, choose `eu-west-1`
   - **Important**: Make sure the region has "FREE TIER AVAILABLE" label

3. Click **"Create"** or **"Create Cluster"**

## Step 5: Create Database User

1. You'll see a security setup screen
2. **Username**: Create a username (e.g., `admin` or `farmer-marketplace`)
3. **Password**: Create a strong password
   - **IMPORTANT**: Save this password! You'll need it for your connection string
   - Click "Show" to see the password as you type
4. Click **"Create Database User"**

## Step 6: Network Access (IP Whitelist)

1. You'll see "Where would you like to connect from?"
2. For development/testing, choose:
   - **"Add My Current IP Address"** - Adds your current IP
   - OR **"Allow Access from Anywhere"** - Adds `0.0.0.0/0` (less secure but easier)
   
3. Click **"Add Entry"** or **"Finish and Close"**

   **Note**: For production, use specific IPs. For now, `0.0.0.0/0` is fine for testing.

## Step 7: Get Your Connection String

1. After setup, you'll see a "Deployment" screen
2. Click **"Connect"** button (on your cluster card)

3. Choose **"Connect your application"**

4. You'll see a connection string that looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

5. **Copy this connection string**

6. **Replace the placeholders**:
   - Replace `<username>` with your database username (from Step 5)
   - Replace `<password>` with your database password (from Step 5)
   - Replace `<dbname>` with your database name (e.g., `farmer-marketplace`)

   **Final connection string should look like:**
   ```
   mongodb+srv://admin:yourpassword123@cluster0.xxxxx.mongodb.net/farmer-marketplace?retryWrites=true&w=majority
   ```

## Step 8: Save to Your .env File

1. Open your `backend/.env` file
2. Add or update:
   ```
   MONGODB_URI=mongodb+srv://admin:yourpassword123@cluster0.xxxxx.mongodb.net/farmer-marketplace?retryWrites=true&w=majority
   ```
   (Use YOUR actual connection string from Step 7)

## Step 9: Test Connection

1. Go back to your project
2. Start your backend: `cd backend && npm run dev`
3. You should see: `MongoDB Connected` in the console
4. If you see an error, check:
   - Username and password are correct
   - IP address is whitelisted
   - Connection string is complete

## Common Issues & Solutions

### Issue: "Authentication failed"
- **Solution**: Double-check username and password in connection string

### Issue: "IP not whitelisted"
- **Solution**: Go to Network Access → Add IP Address → Add your current IP or `0.0.0.0/0`

### Issue: "Connection timeout"
- **Solution**: Check your internet connection and try again

### Issue: "Database name not found"
- **Solution**: MongoDB Atlas creates the database automatically when you first connect. Just make sure the name in your connection string matches what you want.

## Quick Reference: Where to Find Things Later

1. **Connection String**: 
   - Atlas Dashboard → Your Cluster → "Connect" → "Connect your application"

2. **Database Users**:
   - Atlas Dashboard → "Database Access" (left sidebar)

3. **Network Access**:
   - Atlas Dashboard → "Network Access" (left sidebar)

4. **Your Databases**:
   - Atlas Dashboard → "Browse Collections" (left sidebar)

## Next Steps

After MongoDB is set up:
1. ✅ Copy connection string to `backend/.env`
2. ✅ Set up Cloudinary (see CLOUDINARY_SETUP_GUIDE.md)
3. ✅ Continue with deployment steps

---

**Need Help?** If you get stuck at any step, let me know which step and what error message you see!

