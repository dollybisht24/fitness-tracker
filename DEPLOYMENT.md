# Deployment Guide

This guide provides step-by-step instructions for deploying the Fitness Challenge Tracker API to various platforms.

## Table of Contents

- [Render.com Deployment](#rendercom-deployment)
- [Heroku Deployment](#heroku-deployment)
- [AWS Elastic Beanstalk](#aws-elastic-beanstalk)
- [DigitalOcean App Platform](#digitalocean-app-platform)
- [Production Checklist](#production-checklist)

## Render.com Deployment (Recommended)

### Prerequisites
- Render account (free tier available)
- GitHub repository with your code
- MongoDB Atlas cluster

### Steps

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Render**
   - Go to [render.com](https://render.com)
   - Sign up or login
   - Click "New" → "Web Service"
   - Connect your GitHub repository

3. **Configure Web Service**
   - Name: `fitness-challenge-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free (for testing) or Starter (for production)

4. **Add Environment Variables**
   - Click "Environment"
   - Add the following:
     ```
     PORT=5000
     MONGODB_URI=your_mongodb_atlas_uri
     JWT_SECRET=your_secure_jwt_secret
     JWT_EXPIRE=7d
     NODE_ENV=production
     ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Your API will be available at: `https://your-app-name.onrender.com`

### Auto-Deploy from GitHub
Once connected, every push to main branch automatically deploys.

## Heroku Deployment

### Prerequisites
- Heroku account
- Heroku CLI installed

### Steps

1. **Install Heroku CLI**
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create Heroku App**
```bash
heroku create fitness-challenge-api
```

4. **Add Environment Variables**
```bash
heroku config:set PORT=5000
heroku config:set MONGODB_URI="your_mongodb_uri"
heroku config:set JWT_SECRET="your_jwt_secret"
heroku config:set JWT_EXPIRE="7d"
heroku config:set NODE_ENV="production"
```

5. **Deploy**
```bash
git push heroku main
```

6. **View Logs**
```bash
heroku logs --tail
```

## AWS Elastic Beanstalk

### Prerequisites
- AWS account
- AWS CLI installed
- EB CLI installed

### Steps

1. **Install AWS CLI and EB CLI**
```bash
pip install awsebcli
```

2. **Initialize EB Application**
```bash
eb init -p "Node.js 18" fitness-challenge-api
```

3. **Create Environment**
```bash
eb create fitness-challenge-env
```

4. **Configure Environment Variables**
```bash
eb setenv PORT=5000 MONGODB_URI="..." JWT_SECRET="..."
```

5. **Deploy**
```bash
eb deploy
```

6. **Open Application**
```bash
eb open
```

## DigitalOcean App Platform

### Prerequisites
- DigitalOcean account
- GitHub repository

### Steps

1. **Visit DigitalOcean**
   - Go to [digitalocean.com](https://www.digitalocean.com)
   - Click "Apps" → "Create App"

2. **Connect GitHub Repository**
   - Select your GitHub account
   - Choose the fitness-challenge-tracker repository
   - Click "Next"

3. **Configure App**
   - Leave auto-detected settings
   - Add environment variables under "Environmental Variables"
   - Click "Edit Plan" and select your desired tier

4. **Deploy**
   - Click "Create Resources"
   - DigitalOcean deploys your application

## Production Checklist

### Before Deploying

- [ ] **Environment Variables Set**
  ```
  PORT=5000
  MONGODB_URI=production_mongodb_uri
  JWT_SECRET=strong_random_secret
  JWT_EXPIRE=7d
  NODE_ENV=production
  ```

- [ ] **MongoDB Atlas Configured**
  - [ ] Create production cluster
  - [ ] Set IP whitelist
  - [ ] Create database user
  - [ ] Get connection string

- [ ] **JWT Secret Generated**
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

- [ ] **Code Tested Locally**
  ```bash
  npm start
  npm test
  ```

- [ ] **.env Not Committed**
  - [ ] Check .gitignore includes .env
  - [ ] Verify .env not in git history

- [ ] **Dependencies Updated**
  ```bash
  npm update
  npm audit fix
  ```

- [ ] **API Documentation Updated**
  - [ ] README.md updated
  - [ ] Postman collection exported

### After Deployment

- [ ] **Health Check**
  - Visit `https://your-domain/api/health`
  - Verify 200 OK response

- [ ] **Test API Endpoints**
  - Use Postman collection
  - Test authentication
  - Test CRUD operations

- [ ] **Monitor Logs**
  - Check for errors
  - Monitor database connections
  - Watch for performance issues

- [ ] **Set Up Monitoring**
  - Enable server monitoring
  - Set up error tracking
  - Configure alerts

- [ ] **Security Review**
  - [ ] HTTPS enabled
  - [ ] CORS properly configured
  - [ ] Rate limiting considered
  - [ ] Input validation in place

## Domain Configuration

### Custom Domain on Render

1. Go to your Render service
2. Click "Settings"
3. Add custom domain under "Custom Domains"
4. Update DNS records as shown

### SSL/TLS Certificate

Most platforms provide free SSL:
- Render: Automatic
- Heroku: Free with paid dyno
- AWS: Free with AWS Certificate Manager
- DigitalOcean: Free with App Platform

## Scaling Considerations

### Database Scaling
- Monitor MongoDB usage
- Upgrade cluster if needed
- Consider sharding for large datasets

### Application Scaling
- Render: Increase instance size
- Heroku: Add dynos
- AWS: Use auto-scaling groups
- DigitalOcean: Upgrade app tier

## Backup Strategy

### MongoDB Atlas Backup
- Enable automated backups
- Set retention period
- Test restore procedures

### Database Dump
```bash
mongodump --uri="mongodb+srv://user:pass@cluster/db"
```

## Troubleshooting

### Build Fails
```bash
# Check logs
render logs

# Verify build command
npm install
npm start
```

### Connection Timeout
- Check MongoDB URI
- Verify IP whitelist
- Check network connectivity

### 500 Server Error
- Check application logs
- Verify all environment variables
- Test locally

## Support

For platform-specific help:
- Render: https://render.com/docs
- Heroku: https://devcenter.heroku.com
- AWS: https://docs.aws.amazon.com
- DigitalOcean: https://docs.digitalocean.com
