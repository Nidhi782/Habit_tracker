# Healthcare Application - Quick Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies

```bash
# Navigate to backend folder
cd healthcare-app/backend
npm install

# Navigate to frontend folder
cd ../frontend
npm install
```

### Step 2: Configure Environment Variables

```bash
# In backend folder, create .env file
cd backend
cp .env.example .env
```

Edit the `.env` file with your settings:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthcare
JWT_SECRET=your_secret_key_change_this_in_production
NODE_ENV=development
```

### Step 3: Start MongoDB

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**macOS/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
# OR
mongod --dbpath /path/to/your/data/directory
```

### Step 4: Seed Sample Data (Optional but Recommended)

```bash
# In backend folder
cd backend
node seedData.js
```

This will populate your database with:
- 6 sample service providers (2 nurses, 2 caretakers, 2 compounders)
- 6 sample medicines with price comparisons

### Step 5: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
✅ Backend server running at `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
✅ Frontend app running at `http://localhost:3000`

## 🎉 You're Ready!

Open your browser and navigate to `http://localhost:3000`

## 🧪 Testing the Features

### 1. Test the Chatbot
- Click the floating chat icon (💬) in the bottom-right corner
- Try these sample queries:
  - "Hello"
  - "How do I book a nurse?"
  - "What are your prices?"
  - "Compare medicine prices"
  - "What services do you offer?"

### 2. Test Service Booking
- Click "Book Now" or navigate to "Services"
- Select a service type (Nurse/Caretaker/Compounder)
- Choose a professional from the list
- Fill in the booking form
- Submit the booking

### 3. Test Medicine Price Comparison
- Navigate to "Medicine Prices"
- Search for a medicine (e.g., "Paracetamol", "Aspirin")
- Click on a medicine to compare prices
- View the cheapest options across pharmacies

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
sudo systemctl start mongod  # Linux
net start MongoDB            # Windows
brew services start mongodb-community  # macOS
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the port in `.env` file or kill the process using that port
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Frontend Can't Connect to Backend
**Solution:** Check if backend is running and update the API URL
```bash
# In frontend folder, create/edit .env
echo "REACT_APP_API_URL=http://localhost:5000" > .env
```

### npm install Errors
**Solution:** Clear npm cache and reinstall
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📊 API Testing with Postman/cURL

### Test Chatbot
```bash
curl -X POST http://localhost:5000/api/chatbot/message \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello",
    "sessionId": "test_session_123"
  }'
```

### Get Service Providers
```bash
curl http://localhost:5000/api/providers?type=nurse
```

### Search Medicines
```bash
curl http://localhost:5000/api/medicines/search?query=paracetamol
```

## 🎨 Customization

### Change Theme Colors
Edit `frontend/src/index.css`:
```css
:root {
  --primary-color: #4f46e5;  /* Change this */
  --secondary-color: #10b981; /* Change this */
}
```

### Add More Chatbot Intents
Edit `backend/utils/chatbotEngine.js` and add new intents to the `intents` object.

### Modify Service Types
Edit the service types in:
- `backend/models/ServiceProvider.js` (enum values)
- `frontend/src/components/Services.js` (services array)

## 📱 Production Deployment

### Backend (Node.js)
1. Set environment variables on your hosting platform
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Set `NODE_ENV=production`
4. Deploy to Heroku, AWS, DigitalOcean, etc.

### Frontend (React)
1. Build the production version:
```bash
cd frontend
npm run build
```
2. Deploy the `build` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting service

### Environment Variables for Production
```env
# Backend
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare
JWT_SECRET=use_a_strong_random_secret_here
NODE_ENV=production

# Frontend
REACT_APP_API_URL=https://your-backend-domain.com
```

## 🔐 Security Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication
- [ ] Add rate limiting to API endpoints
- [ ] Implement user authentication
- [ ] Validate and sanitize all inputs
- [ ] Use environment variables for sensitive data
- [ ] Enable CORS only for trusted domains

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## 💡 Tips

1. **Use nodemon for development**: Already configured in `package.json`
   ```bash
   npm run dev  # Auto-restarts on file changes
   ```

2. **Check API health**: Visit `http://localhost:5000/api/health`

3. **View all endpoints**: Visit `http://localhost:5000/`

4. **MongoDB GUI**: Use MongoDB Compass for visual database management

5. **React DevTools**: Install React Developer Tools browser extension

## 🆘 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review the code comments in each file
- Test the API endpoints individually
- Check browser console for frontend errors
- Check terminal logs for backend errors

## 🎯 Next Steps

After setup, consider:
1. Implementing user authentication
2. Adding payment gateway integration
3. Setting up email notifications
4. Creating an admin dashboard
5. Adding more chatbot intents
6. Implementing real-time features with Socket.io

---

**Happy Coding! 🚀**
