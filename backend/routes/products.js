
import express from 'express';
import Product from '../models/Product.js';
const router = express.Router();

router.get('/', async (req,res)=>{
  const list = await Product.find();
  res.json(list);
});

router.post('/', async (req,res)=>{
  const p = new Product(req.body);
  await p.save();
  res.status(201).json(p);
});

export default router;
