
import express from 'express';
import Design from '../models/Design.js';
const router = express.Router();

router.get('/', async (req,res)=>{
  const list = await Design.find();
  res.json(list);
});

router.post('/', async (req,res)=>{
  const d = new Design(req.body);
  await d.save();
  res.status(201).json(d);
});

export default router;
