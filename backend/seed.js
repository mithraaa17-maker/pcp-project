const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});
    
    const testUsers = [
      { username: 'requester1', email: 'requester1@test.com', password: 'password123', role: 'REQUESTER' },
      { username: 'manager1', email: 'manager1@test.com', password: 'password123', role: 'MANAGER' },
      { username: 'delegate1', email: 'delegate1@test.com', password: 'password123', role: 'DELEGATE' }
    ];

    for (let user of testUsers) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
      await User.create(user);
      console.log(`Created ${user.role}: ${user.email}`);
    }

    console.log('Seed data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedUsers());