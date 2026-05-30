#!/usr/bin/env node

/**
 * Seed Script for Fitness Challenge Tracker
 * Usage: node seed.js
 * This script populates the database with sample data for testing
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Challenge = require('./models/Challenge');
const Progress = require('./models/Progress');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Challenge.deleteMany({});
    await Progress.deleteMany({});

    // Create sample users
    console.log('Creating sample users...');
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        age: 28,
        fitnessGoal: 'weight_loss',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        age: 25,
        fitnessGoal: 'muscle_gain',
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        age: 35,
        fitnessGoal: 'endurance',
      },
      {
        name: 'Sarah Williams',
        email: 'sarah@example.com',
        password: 'password123',
        age: 30,
        fitnessGoal: 'overall_health',
      },
    ]);

    console.log(`✓ Created ${users.length} users`);

    // Create sample challenges
    console.log('Creating sample challenges...');
    const challenges = await Challenge.create([
      {
        title: '30-Day Running Challenge',
        description: 'Run 5km every day for 30 days to build endurance and stamina.',
        duration: 30,
        difficulty: 'intermediate',
        startDate: new Date('2024-06-01'),
        endDate: new Date('2024-07-01'),
        createdBy: users[0]._id,
        participants: [users[1]._id, users[2]._id],
        status: 'active',
      },
      {
        title: 'Beginner Yoga Challenge',
        description: 'Daily 20-minute yoga sessions for flexibility and relaxation.',
        duration: 21,
        difficulty: 'beginner',
        startDate: new Date('2024-06-01'),
        endDate: new Date('2024-06-22'),
        createdBy: users[1]._id,
        participants: [users[0]._id, users[3]._id],
        status: 'active',
      },
      {
        title: 'Advanced Gym Challenge',
        description: 'Intensive weight training and cardio workouts for muscle building.',
        duration: 45,
        difficulty: 'advanced',
        startDate: new Date('2024-07-01'),
        endDate: new Date('2024-08-15'),
        createdBy: users[2]._id,
        participants: [users[0]._id, users[1]._id],
        status: 'active',
      },
      {
        title: 'Swimming Marathon',
        description: 'Increase swimming distance gradually over 60 days.',
        duration: 60,
        difficulty: 'expert',
        startDate: new Date('2024-08-01'),
        endDate: new Date('2024-09-30'),
        createdBy: users[3]._id,
        participants: [],
        status: 'active',
      },
    ]);

    console.log(`✓ Created ${challenges.length} challenges`);

    // Create sample progress records
    console.log('Creating sample progress records...');
    const progressRecords = await Progress.create([
      {
        user: users[1]._id,
        challenge: challenges[0]._id,
        completedDays: 15,
        caloriesBurned: 7500,
        status: 'in_progress',
        notes: 'Great progress! Feeling stronger each day.',
        lastUpdated: new Date(),
      },
      {
        user: users[2]._id,
        challenge: challenges[0]._id,
        completedDays: 20,
        caloriesBurned: 10000,
        status: 'in_progress',
        notes: 'Almost halfway through the challenge!',
        lastUpdated: new Date(),
      },
      {
        user: users[0]._id,
        challenge: challenges[1]._id,
        completedDays: 10,
        caloriesBurned: 3000,
        status: 'in_progress',
        notes: 'Yoga is helping with flexibility.',
        lastUpdated: new Date(),
      },
      {
        user: users[3]._id,
        challenge: challenges[1]._id,
        completedDays: 8,
        caloriesBurned: 2400,
        status: 'in_progress',
        notes: 'Feeling more relaxed.',
        lastUpdated: new Date(),
      },
      {
        user: users[0]._id,
        challenge: challenges[2]._id,
        completedDays: 5,
        caloriesBurned: 5000,
        status: 'in_progress',
        notes: 'Building muscle nicely.',
        lastUpdated: new Date(),
      },
      {
        user: users[1]._id,
        challenge: challenges[2]._id,
        completedDays: 3,
        caloriesBurned: 3000,
        status: 'in_progress',
        notes: 'Just started the gym challenge.',
        lastUpdated: new Date(),
      },
    ]);

    console.log(`✓ Created ${progressRecords.length} progress records`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Login Credentials:');
    console.log('Email: john@example.com');
    console.log('Password: password123');
    console.log('\nEmail: jane@example.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

const main = async () => {
  await connectDB();
  await seedData();
};

main();
