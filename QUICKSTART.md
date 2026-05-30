# Fitness Challenge Tracker - Quick Start Guide

## 🚀 Project Overview

A complete, production-ready REST API backend for a Fitness Challenge Tracker with:
- JWT Authentication
- MongoDB Integration
- Challenge Management
- Progress Tracking
- User Statistics
- Advanced Filtering & Sorting

## 📁 Project Structure

```
FITNESS CHALLENGE TRACKER/
├── config/
│   └── database.js                 # MongoDB connection
├── controllers/
│   ├── authController.js          # Authentication logic
│   ├── challengeController.js      # Challenge CRUD
│   └── progressController.js       # Progress tracking
├── middleware/
│   ├── auth.js                    # JWT authentication
│   ├── errorHandler.js            # Error handling
│   └── logger.js                  # Request logging
├── models/
│   ├── User.js                    # User schema
│   ├── Challenge.js               # Challenge schema
│   └── Progress.js                # Progress schema
├── routes/
│   ├── authRoutes.js              # Auth endpoints
│   ├── challengeRoutes.js         # Challenge endpoints
│   └── progressRoutes.js          # Progress endpoints
├── server.js                       # Main application
├── seed.js                         # Sample data
├── package.json                    # Dependencies
├── .env                            # Configuration (local)
├── .env.example                    # Configuration template
├── .gitignore                      # Git ignore rules
├── README.md                       # Full documentation
├── API_ENDPOINTS.md               # Quick API reference
├── DEPLOYMENT.md                  # Deployment guide
├── Fitness_Challenge_Tracker_API.postman_collection.json
└── QUICKSTART.md                  # This file
```

## ⚡ Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
# Update .env with your MongoDB URI
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/fitness-tracker
JWT_SECRET=your_secret_key_here
```

### 3. Start Server
```bash
npm start
```

Server runs on `http://localhost:5000`

### 4. Test API
```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "age": 28,
    "fitnessGoal": "weight_loss"
  }'
```

## 📚 Key Features

### ✅ Authentication
- User registration with validation
- Secure login with JWT
- Password hashing with bcrypt
- Protected routes

### ✅ Challenges
- Create/Read/Update/Delete challenges
- Filter by difficulty and duration
- Sort by latest/oldest
- Join challenges

### ✅ Progress Tracking
- Log workout progress
- Track calories burned
- Update completion status
- View statistics

### ✅ Data Management
- MongoDB schemas with validation
- Relationships between users, challenges, progress
- Unique constraints
- Automatic timestamps

### ✅ API Features
- RESTful architecture
- Consistent JSON responses
- Comprehensive error handling
- Request logging
- CORS enabled

## 🔐 Authentication Flow

```
1. User registers
   POST /api/auth/register
   
2. System creates user + returns JWT token
   Response: { token, user }
   
3. User includes token in headers
   Authorization: Bearer {token}
   
4. Protected routes validate token
   Middleware: protect()
   
5. If valid, user data added to request
   req.user = decoded token data
```

## 📝 Database Schema Overview

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  age: Number,
  fitnessGoal: String,
  timestamps: true
}
```

### Challenge
```javascript
{
  title: String,
  description: String,
  duration: Number,
  difficulty: String,
  startDate: Date,
  endDate: Date,
  createdBy: ObjectId (User),
  participants: [ObjectId],
  status: String,
  timestamps: true
}
```

### Progress
```javascript
{
  user: ObjectId (User),
  challenge: ObjectId (Challenge),
  completedDays: Number,
  caloriesBurned: Number,
  status: String,
  notes: String,
  lastUpdated: Date,
  timestamps: true
}
```

## 🔌 API Endpoints Summary

### Auth (Public)
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get profile (Protected)

### Challenges
- `GET /api/challenges` - List all
- `POST /api/challenges` - Create (Protected)
- `GET /api/challenges/:id` - Get one
- `PUT /api/challenges/:id` - Update (Protected)
- `DELETE /api/challenges/:id` - Delete (Protected)
- `POST /api/challenges/:id/join` - Join (Protected)

### Progress
- `GET /api/progress` - List user progress (Protected)
- `POST /api/progress` - Add progress (Protected)
- `GET /api/progress/:id` - Get one (Protected)
- `PUT /api/progress/:id` - Update (Protected)
- `DELETE /api/progress/:id` - Delete (Protected)
- `GET /api/progress/challenge/:id/stats` - Statistics

## 🧪 Testing with Postman

1. **Import Collection**
   - Open Postman
   - Click Import
   - Select `Fitness_Challenge_Tracker_API.postman_collection.json`

2. **Set Token Variable**
   - Register or Login
   - Copy the token from response
   - Set `{{token}}` variable in Postman

3. **Test Endpoints**
   - All requests are pre-configured
   - Just click Send

## 🗄️ MongoDB Setup

### Free MongoDB Atlas
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster (free tier)
4. Create database user
5. Whitelist IP address
6. Get connection string
7. Update `.env` MONGODB_URI

## 🌐 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db

# Authentication
JWT_SECRET=your_secret_key_minimum_32_characters
JWT_EXPIRE=7d
```

## 📊 Sample Data

### Seed Database
```bash
node seed.js
```

**Sample Credentials:**
```
Email: john@example.com
Password: password123
```

## 🚀 Deployment

### Quick Deploy to Render
1. Push code to GitHub
2. Go to render.com
3. Create new Web Service
4. Connect GitHub repo
5. Add environment variables
6. Deploy!

See `DEPLOYMENT.md` for detailed instructions.

## 🔒 Security Checklist

- [x] Password hashing with bcrypt
- [x] JWT authentication
- [x] Protected routes
- [x] Input validation
- [x] Error handling
- [x] CORS configured
- [x] Environment variables used
- [ ] Rate limiting (add for production)
- [ ] HTTPS (enable in production)
- [ ] Sensitive data in .env (not in code)

## 📖 Documentation Files

1. **README.md** - Complete documentation
2. **API_ENDPOINTS.md** - API quick reference
3. **DEPLOYMENT.md** - Deployment guide
4. **QUICKSTART.md** - This file

## 🆘 Common Issues

### Port Already in Use
```bash
# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID {PID} /F
```

### MongoDB Connection Error
- Verify connection string
- Check IP whitelist in Atlas
- Ensure database user exists

### Postman Authorization Error
- Verify token is copied correctly
- Check token expiration (default: 7 days)
- Re-login if token expired

## 📞 Support Resources

- **Mongoose Docs**: https://mongoosejs.com
- **Express Docs**: https://expressjs.com
- **JWT Guide**: https://jwt.io
- **MongoDB Atlas**: https://mongodb.com/cloud/atlas
- **Render Docs**: https://render.com/docs

## 📈 Next Steps

### Enhancements to Consider
- [ ] Add pagination
- [ ] Add search functionality
- [ ] Add rate limiting
- [ ] Add email notifications
- [ ] Add analytics
- [ ] Add admin dashboard
- [ ] Add file uploads
- [ ] Add notifications
- [ ] Add achievements/badges
- [ ] Add leaderboards

### Performance Optimization
- [ ] Add caching (Redis)
- [ ] Add database indexing
- [ ] Implement pagination
- [ ] Add compression middleware
- [ ] Optimize queries

## 🎓 Learning Resources

This project demonstrates:
- MVC architecture
- RESTful API design
- JWT authentication
- MongoDB modeling
- Error handling
- Middleware usage
- Input validation
- Async/await patterns
- Environment configuration

## ✨ Best Practices Implemented

✅ Clean code structure
✅ Consistent naming conventions
✅ Comprehensive error handling
✅ Input validation
✅ Security best practices
✅ Scalable architecture
✅ Detailed documentation
✅ Production-ready code

## 📝 Version

- **Version**: 1.0.0
- **Last Updated**: May 2024
- **Node.js**: v14+
- **MongoDB**: 4.0+

## 📄 License

ISC License

---

## 🎯 Getting Help

1. Check README.md for detailed docs
2. Review API_ENDPOINTS.md for endpoint reference
3. See DEPLOYMENT.md for deployment help
4. Import Postman collection for testing
5. Check console logs for errors

**Happy Coding! 🚀**

---

**Ready to deploy?** See DEPLOYMENT.md
**Need API reference?** See API_ENDPOINTS.md
**Want full docs?** See README.md
