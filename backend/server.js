
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import designRoutes from './routes/designs.js';
import orderRoutes from './routes/orders.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/furniture_shop_demo';
mongoose.connect(MONGO, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('MongoDB connected'))
  .catch(err=> console.error('MongoDB error', err));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/designs', designRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req,res)=> res.send('Backend API OK'));

import Product from './models/Product.js';
async function seedProducts(){
  try{
    const count = await Product.countDocuments();
    if(count === 0){
      const samples = [
        { name: 'Стіл Modern', price: 10000, description: 'Дерев\'яний стіл, 120x60 см', image: 'https://via.placeholder.com/400x300?text=%D0%A1%D1%82%D1%96%D0%BB' },
        { name: 'Диван Cozy', price: 25000, description: 'Комфортний двомісний диван', image: 'https://via.placeholder.com/400x300?text=%D0%94%D0%B8%D0%B2%D0%B0%D0%BD' },
        { name: 'Шафа Classic', price: 18000, description: 'Шафа з трьома дверима', image: 'https://via.placeholder.com/400x300?text=%D0%A8%D0%B0%D1%84%D0%B0' }
      ];
      await Product.insertMany(samples);
      console.log('Seeded sample products');
    } else {
      console.log('Products already exist, skipping seeder');
    }
  } catch(err){
    console.error('Seeding error', err);
  }
}
seedProducts();

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
