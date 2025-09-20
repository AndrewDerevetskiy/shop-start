
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = express.Router();

router.post('/register', async (req,res)=>{
  try{
    const { username, email, password, role } = req.body;
    const hashed = password ? await bcrypt.hash(password, 10) : null;
    const u = new User({ username, email, password: hashed, role });
    await u.save();
    res.status(201).json({ id: u._id, username: u.username, role: u.role });
  } catch(err){ res.status(500).json({ error: 'fail' }); }
});

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(404).json({ error: 'not found' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ error: 'invalid' });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret');
    res.json({ token, user: { id: user._id, username: user.username, role: user.role }});
  } catch(err){ res.status(500).json({ error: 'err' }); }
});

export default router;
