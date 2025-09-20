
import React, { useState } from 'react';
export default function AuthPage({ onAuth }){
  const [role,setRole]=useState('buyer');
  const [name,setName]=useState('demo');
  function submit(e){ e.preventDefault(); onAuth({ username:name, role }); }
  return (<div style={{padding:20}}><h2>Demo login</h2><form onSubmit={submit}><input value={name} onChange={e=>setName(e.target.value)} placeholder='Name'/><br/><label>Role</label><select value={role} onChange={e=>setRole(e.target.value)}><option value='buyer'>buyer</option><option value='seller'>seller</option><option value='designer'>designer</option></select><br/><button>Enter</button></form></div>);
}
