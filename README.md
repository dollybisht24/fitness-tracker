# Fitness Challenge Tracker API

A complete backend API for managing fitness challenges with user authentication, challenge creation, progress tracking, and analytics.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
- [Database Schemas](#database-schemas)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Deployment](#deployment)
- [Sample API Responses](#sample-api-responses)

## Features

✅ JWT Authentication (Register & Login)
✅ User Profile Management
✅ Challenge CRUD Operations
✅ Challenge Filtering & Sorting
✅ Progress Tracking
✅ User Statistics
✅ Challenge Statistics
✅ Password Hashing with bcryptjs
✅ Input Validation & Error Handling
✅ MongoDB Integration
✅ RESTful API Architecture
✅ Protected Routes
✅ Comprehensive Logging
✅ Ready for Deployment

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Mongoose Schemas
- **Logging**: Morgan
- **CORS**: Enabled
- **Environment**: dotenv

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free cluster)

### Steps

1. **Clone the repository**
```bash
cd FITNESS\ CHALLENGE\ TRACKER
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
cp .env.example .env
```

4. **Update .env with your credentials**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fitness-tracker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## Configuration

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Replace `username`, `password`, and `cluster` in `.env`

### JWT Secret

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Running the Server

### Development Mode
```bash
npm start
```

### Production Mode
```bash
NODE_ENV=production npm start
```

Server will run on `http://localhost:5000`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
- **POST** `/auth/register`
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "age": 28,
  "fitnessGoal": "weight_loss"
}
```
- **Response** (201):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "fitnessGoal": "weight_loss"
  }
}
```

#### Login User
- **POST** `/auth/login`
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response** (200):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "fitnessGoal": "weight_loss"
  }
}
```

#### Get Current User
- **GET** `/auth/me`
- **Headers**: `Authorization: Bearer {token}`
- **Response** (200):
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "fitnessGoal": "weight_loss"
  }
}
```

### Challenge Endpoints

#### Create Challenge
- **POST** `/challenges`
- **Headers**: `Authorization: Bearer {token}`
- **Body**:
```json
{
  "title": "30-Day Running Challenge",
  "description": "Run 5km every day for 30 days",
  "duration": 30,
  "difficulty": "intermediate",
  "startDate": "2024-06-01",
  "endDate": "2024-07-01"
}
```
- **Response** (201):
```json
{
  "success": true,
  "data": {
    "_id": "607f1f77bcf86cd799439012",
    "title": "30-Day Running Challenge",
    "description": "Run 5km every day for 30 days",
    "duration": 30,
    "difficulty": "intermediate",
    "startDate": "2024-06-01T00:00:00.000Z",
    "endDate": "2024-07-01T00:00:00.000Z",
    "createdBy": "507f1f77bcf86cd799439011",
    "participants": [],
    "status": "active",
    "createdAt": "2024-05-27T10:30:00.000Z",
    "updatedAt": "2024-05-27T10:30:00.000Z"
  }
}
```

#### Get All Challenges
- **GET** `/challenges`
- **Query Parameters**:
  - `difficulty`: beginner, intermediate, advanced, expert
  - `duration`: max duration in days
  - `sort`: latest or oldest
- **Example**: `/challenges?difficulty=intermediate&sort=latest`
- **Response** (200):
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "607f1f77bcf86cd799439012",
      "title": "30-Day Running Challenge",
      "description": "Run 5km every day for 30 days",
      "duration": 30,
      "difficulty": "intermediate",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "participants": [],
      "status": "active",
      "createdAt": "2024-05-27T10:30:00.000Z",
      "updatedAt": "2024-05-27T10:30:00.000Z"
    }
  ]
}
```

#### Get Single Challenge
- **GET** `/challenges/:id`
- **Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "607f1f77bcf86cd799439012",
    "title": "30-Day Running Challenge",
    "description": "Run 5km every day for 30 days",
    "duration": 30,
    "difficulty": "intermediate",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    "participants": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Jane Smith"
      }
    ],
    "status": "active"
  }
}
```

#### Update Challenge
- **PUT** `/challenges/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Body**: (any field to update)
```json
{
  "title": "Updated Title",
  "status": "active"
}
```
- **Response** (200): Updated challenge object

#### Delete Challenge
- **DELETE** `/challenges/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Response** (200):
```json
{
  "success": true,
  "message": "Challenge deleted successfully"
}
```

#### Join Challenge
- **POST** `/challenges/:id/join`
- **Headers**: `Authorization: Bearer {token}`
- **Response** (200):
```json
{
  "success": true,
  "message": "Successfully joined the challenge",
  "data": { ... }
}
```

### Progress Endpoints

#### Add Progress
- **POST** `/progress`
- **Headers**: `Authorization: Bearer {token}`
- **Body**:
```json
{
  "challengeId": "607f1f77bcf86cd799439012",
  "completedDays": 5,
  "caloriesBurned": 2500,
  "status": "in_progress",
  "notes": "Great progress!"
}
```
- **Response** (201):
```json
{
  "success": true,
  "data": {
    "_id": "707f1f77bcf86cd799439020",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    "challenge": {
      "_id": "607f1f77bcf86cd799439012",
      "title": "30-Day Running Challenge"
    },
    "completedDays": 5,
    "caloriesBurned": 2500,
    "status": "in_progress",
    "notes": "Great progress!",
    "lastUpdated": "2024-05-27T10:35:00.000Z",
    "createdAt": "2024-05-27T10:35:00.000Z",
    "updatedAt": "2024-05-27T10:35:00.000Z"
  }
}
```

#### Get User Progress
- **GET** `/progress`
- **Headers**: `Authorization: Bearer {token}`
- **Query Parameters**:
  - `challengeId`: Filter by challenge (optional)
  - `sort`: highest_calories, most_days, or recent
- **Response** (200):
```json
{
  "success": true,
  "count": 2,
  "data": [ ... ]
}
```

#### Update Progress
- **PUT** `/progress/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Body**: (any field to update)
```json
{
  "completedDays": 10,
  "caloriesBurned": 5000
}
```
- **Response** (200): Updated progress object

#### Get Single Progress
- **GET** `/progress/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Response** (200): Progress object

#### Delete Progress
- **DELETE** `/progress/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Response** (200):
```json
{
  "success": true,
  "message": "Progress record deleted successfully"
}
```

#### Get Challenge Statistics
- **GET** `/progress/challenge/:challengeId/stats`
- **Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "607f1f77bcf86cd799439012",
    "totalParticipants": 5,
    "totalCaloriesBurned": 12500,
    "avgCompletedDays": 8,
    "avgCaloriesBurned": 2500
  }
}
```

## Database Schemas

### User Schema
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  age: Number (required, 13-120),
  fitnessGoal: String (required, enum: weight_loss, muscle_gain, endurance, flexibility, overall_health),
  timestamps: true
}
```

### Challenge Schema
```javascript
{
  title: String (required, 3-100 chars),
  description: String (required, 10-1000 chars),
  duration: Number (required, 1-365 days),
  difficulty: String (required, enum: beginner, intermediate, advanced, expert),
  startDate: Date (required),
  endDate: Date (required, must be after startDate),
  createdBy: ObjectId (ref: User),
  participants: [ObjectId] (ref: User),
  status: String (enum: active, completed, cancelled, default: active),
  timestamps: true
}
```

### Progress Schema
```javascript
{
  user: ObjectId (ref: User, required),
  challenge: ObjectId (ref: Challenge, required),
  completedDays: Number (required, min 0),
  caloriesBurned: Number (required, min 0),
  status: String (enum: not_started, in_progress, completed, abandoned),
  notes: String (max 500 chars),
  lastUpdated: Date (default: now),
  timestamps: true,
  unique: user + challenge
}
```

## Authentication

### Token Format
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiration
- Default: 7 days
- Configurable via `JWT_EXPIRE` in `.env`

### Protected Routes
- POST `/api/challenges` - Requires authentication
- PUT `/api/challenges/:id` - Requires authentication + authorization
- DELETE `/api/challenges/:id` - Requires authentication + authorization
- POST `/api/challenges/:id/join` - Requires authentication
- All `/api/progress/*` endpoints (except stats) - Require authentication

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error description"
}
```

### Status Codes
- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

### Common Errors

**Invalid Token**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**Duplicate Email**
```json
{
  "success": false,
  "message": "Duplicate field value entered"
}
```

**Validation Error**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

## Deployment

### Prepare for Production

1. **Update .env for production**
```env
PORT=5000
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
JWT_EXPIRE=7d
NODE_ENV=production
```

2. **Verify dependencies**
```bash
npm install
```

3. **Test the application**
```bash
npm start
```

### Deploy to Render

1. **Create Render account** at [render.com](https://render.com)

2. **Connect your GitHub repository**

3. **Create new Web Service**
   - Select your repository
   - Set build command: `npm install`
   - Set start command: `npm start`

4. **Add environment variables**
   - Add all variables from `.env` in Render dashboard

5. **Deploy**
   - Render will automatically deploy when you push to main branch

### Alternative Deployment Options

- **Heroku**: `git push heroku main`
- **AWS**: Use Elastic Beanstalk or EC2
- **Google Cloud**: Use App Engine or Cloud Run
- **DigitalOcean**: Deploy via App Platform
- **Azure**: Use App Service

## Sample API Responses

### Success Response Structure
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### List Response Structure
```json
{
  "success": true,
  "count": 5,
  "data": [ ... ]
}
```

### Authentication Response
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "age": 28,
    "fitnessGoal": "weight_loss"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Project Structure

```
FITNESS CHALLENGE TRACKER/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── challengeController.js
│   └── progressController.js
├── middleware/
│   ├── auth.js
│   ├── logger.js
│   └── errorHandler.js
├── models/
│   ├── User.js
│   ├── Challenge.js
│   └── Progress.js
├── routes/
│   ├── authRoutes.js
│   ├── challengeRoutes.js
│   └── progressRoutes.js
├── .env.example
├── server.js
├── package.json
├── README.md
└── Fitness_Challenge_Tracker_API.postman_collection.json
```

## Testing with Postman

1. **Import Collection**: Open Postman → Import → Select `Fitness_Challenge_Tracker_API.postman_collection.json`

2. **Set Variable**: In Postman, set `token` variable after login

3. **Test Endpoints**: Use the pre-configured requests in the collection

## Best Practices

✅ Use JWT tokens for authentication
✅ Always hash passwords with bcryptjs
✅ Validate input on both client and server
✅ Use proper HTTP status codes
✅ Log all important operations
✅ Handle errors gracefully
✅ Use environment variables for sensitive data
✅ Implement rate limiting in production
✅ Use HTTPS in production
✅ Keep database queries optimized

## Security Considerations

⚠️ **Production Checklist**:
- Change JWT_SECRET to a strong random string
- Enable HTTPS
- Set secure CORS policies
- Implement rate limiting
- Add request validation
- Monitor for suspicious activities
- Regular security audits
- Keep dependencies updated
- Use environment variables properly

## Troubleshooting

### MongoDB Connection Error
- Verify connection string in .env
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

### JWT Token Issues
- Verify JWT_SECRET matches on server
- Check token expiration
- Ensure Bearer prefix is included

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

## License

ISC

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Coding! 🏋️‍♂️💪**
