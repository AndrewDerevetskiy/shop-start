
import React, { useState } from 'react';
import AuthPage from './components/AuthPage';
import BuyerPage from './components/BuyerPage';
import SellerPage from './components/SellerPage';
import DesignerPage from './components/DesignerPage';

export default function App(){
  const [user, setUser] = useState(null);
  if(!user) return <AuthPage onAuth={setUser} />;
  if(user.role==='buyer') return <BuyerPage user={user} />;
  if(user.role==='seller') return <SellerPage user={user} />;
  if(user.role==='designer') return <DesignerPage user={user} />;
  return <div>Unknown role</div>;
}
