require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const productRoutes = require('./routes/productRoute');
const orderRoutes = require('./routes/orderRoute');
const userRoutes = require('./routes/userRoute');

const app = express();

// ====== Environment variables ======
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("Error: MONGODB_URI not found in .env file");
  process.exit(1);
}

// ====== Middleware ======
app.use(cors({
  origin: 'http://localhost:5173', // Vite frontend port
  credentials: true, // agar cookies use kar rahe ho
}));
app.use(express.json());

// ====== Routes ======
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

// ====== MongoDB Connection ======
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

// ====== Start Server ======
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
