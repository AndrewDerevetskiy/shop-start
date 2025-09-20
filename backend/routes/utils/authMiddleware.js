
import jwt from 'jsonwebtoken';
export function verifyToken(req,res,next){
  const token = req.headers['authorization']?.split(' ')[1];
  if(!token) return res.status(403).json({ error: 'No token' });
  try{ const d = jwt.verify(token, process.env.JWT_SECRET || 'secret'); req.user = d; next(); } catch(e){ res.status(401).json({ error:'Invalid' }); }
}
export function requireRole(r){ return (req,res,next)=>{ if(req.user?.role !== r) return res.status(403).json({ error:'Forbidden' }); next(); } }
