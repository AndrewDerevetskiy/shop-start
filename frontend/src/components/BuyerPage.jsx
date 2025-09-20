
import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function BuyerPage(){ const [products,setProducts]=useState([]);
  useEffect(()=>{ axios.get('http://localhost:5000/api/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (<div style={{padding:20}}><h2>Catalog</h2><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>{products.map(p=>(<div key={p._id} style={{background:'#fff',padding:10,borderRadius:8}}><img src={p.image} style={{width:'100%',height:150,objectFit:'cover'}} alt=''/><h3>{p.name}</h3><p>{p.description}</p><strong>{p.price} грн</strong></div>))}</div></div>);
}
