# API Endpoints Reference

## Quick Reference Guide

### Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### 1. Register User
```
POST /auth/register
```
**Required Fields**: name, email, password, age, fitnessGoal
**Response**: 201 Created

### 2. Login User
```
POST /auth/login
```
**Required Fields**: email, password
**Response**: 200 OK

### 3. Get Current User
```
GET /auth/me
Authorization: Bearer {token}
```
**Response**: 200 OK

---

## Challenge Endpoints

### 1. Create Challenge
```
POST /challenges
Authorization: Bearer {token}
```
**Required Fields**: title, description, duration, difficulty, startDate, endDate
**Response**: 201 Created

### 2. Get All Challenges
```
GET /challenges
```
**Query Parameters** (optional):
- `difficulty`: beginner | intermediate | advanced | expert
- `duration`: number (days)
- `sort`: latest | oldest

**Example**: `/challenges?difficulty=intermediate&sort=latest`
**Response**: 200 OK

### 3. Get Single Challenge
```
GET /challenges/:id
```
**Response**: 200 OK

### 4. Update Challenge
```
PUT /challenges/:id
Authorization: Bearer {token}
```
**Optional Fields**: Any field from challenge schema
**Response**: 200 OK

### 5. Delete Challenge
```
DELETE /challenges/:id
Authorization: Bearer {token}
```
**Response**: 200 OK

### 6. Join Challenge
```
POST /challenges/:id/join
Authorization: Bearer {token}
```
**Response**: 200 OK

---

## Progress Endpoints

### 1. Add Progress
```
POST /progress
Authorization: Bearer {token}
```
**Required Fields**: challengeId, completedDays, caloriesBurned
**Optional Fields**: status, notes
**Response**: 201 Created

### 2. Get User Progress
```
GET /progress
Authorization: Bearer {token}
```
**Query Parameters** (optional):
- `challengeId`: specific challenge ID
- `sort`: highest_calories | most_days | recent

**Example**: `/progress?sort=highest_calories`
**Response**: 200 OK

### 3. Get Single Progress Record
```
GET /progress/:id
Authorization: Bearer {token}
```
**Response**: 200 OK

### 4. Update Progress
```
PUT /progress/:id
Authorization: Bearer {token}
```
**Optional Fields**: completedDays, caloriesBurned, status, notes
**Response**: 200 OK

### 5. Delete Progress Record
```
DELETE /progress/:id
Authorization: Bearer {token}
```
**Response**: 200 OK

### 6. Get Challenge Statistics
```
GET /progress/challenge/:challengeId/stats
```
**Response**: 200 OK

---

## Health Check

### Server Health
```
GET /api/health
```
**Response**: 200 OK

### Server Info
```
GET /api
```
**Response**: 200 OK with server info

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal error |

---

## Authentication Header

All protected endpoints require:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Request/Response Format

### Request Format
```json
{
  "field1": "value1",
  "field2": "value2"
}
```

### Success Response Format
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Enums Reference

### Fitness Goals
- `weight_loss`
- `muscle_gain`
- `endurance`
- `flexibility`
- `overall_health`

### Difficulty Levels
- `beginner`
- `intermediate`
- `advanced`
- `expert`

### Challenge Status
- `active`
- `completed`
- `cancelled`

### Progress Status
- `not_started`
- `in_progress`
- `completed`
- `abandoned`

---

## Query Parameters

### Filtering
```
GET /challenges?difficulty=intermediate&duration=30
```

### Sorting
```
GET /challenges?sort=latest
GET /progress?sort=highest_calories
GET /progress?sort=most_days
```

---

## Common Errors

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Challenge not found"
}
```

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

---

## Useful Tips

1. **Save Token**: After login, save the token and use it for all protected requests
2. **Postman**: Import the collection file for easier testing
3. **Browser Dev Tools**: Use Network tab to debug requests
4. **Pagination**: Not implemented; consider adding for large datasets
5. **Rate Limiting**: Not implemented; add for production

---

## Complete Example Flow

### 1. Register
```bash
POST /auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "age": 28,
  "fitnessGoal": "weight_loss"
}
```
Response: token + user data

### 2. Create Challenge
```bash
POST /challenges
Authorization: Bearer {token}
{
  "title": "30-Day Running",
  "description": "Run 5km daily",
  "duration": 30,
  "difficulty": "intermediate",
  "startDate": "2024-06-01",
  "endDate": "2024-07-01"
}
```

### 3. Join Challenge
```bash
POST /challenges/{challengeId}/join
Authorization: Bearer {token}
```

### 4. Add Progress
```bash
POST /progress
Authorization: Bearer {token}
{
  "challengeId": "{challengeId}",
  "completedDays": 5,
  "caloriesBurned": 2500
}
```

### 5. Get Progress
```bash
GET /progress
Authorization: Bearer {token}
```

---

**Last Updated**: May 2024
**API Version**: 1.0.0
