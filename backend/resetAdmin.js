const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB...');
    await User.deleteOne({ email: 'admin@dressshop.com' });
    await User.create({
      name: 'Admin User',
      email: 'admin@dressshop.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('');
    console.log('SUCCESS! Admin account reset.');
    console.log('Email:    admin@dressshop.com');
    console.log('Password: admin123');
    console.log('');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
