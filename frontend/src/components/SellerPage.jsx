
import React, { useState } from 'react';
import axios from 'axios';
export default function SellerPage({ user }){
  const [name,setName]=useState(''); const [price,setPrice]=useState(''); const [desc,setDesc]=useState(''); const [img,setImg]=useState('https://via.placeholder.com/400x300');
  const submit=async e=>{ e.preventDefault(); await axios.post('http://localhost:5000/api/products',{name,price:parseFloat(price),description:desc,image:img}).then(()=>{ setName(''); setPrice(''); setDesc(''); alert('added');}).catch(()=>alert('error')); };
  return (<div style={{padding:20}}><h2>Seller ({user?.username})</h2><form onSubmit={submit}><input value={name} onChange={e=>setName(e.target.value)} placeholder='Name' required/><br/><input value={price} onChange={e=>setPrice(e.target.value)} placeholder='Price' required/><br/><textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder='Desc'/><br/><input value={img} onChange={e=>setImg(e.target.value)} placeholder='Image URL'/><br/><button>Add</button></form></div>);
}
