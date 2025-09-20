
import express from 'express';
import Order from '../models/Order.js';
const router = express.Router();

router.get('/', async (req,res)=>{
  const list = await Order.find();
  res.json(list);
});

router.post('/', async (req,res)=>{
  const o = new Order(req.body);
  await o.save();
  res.status(201).json(o);
});

export default router;
