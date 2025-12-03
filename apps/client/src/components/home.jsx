import { useEffect, useState } from "react";

export default function Home(){
  const [showLogin, setShowLogin] = useState(false);
  useEffect(()=>{
    const t = setTimeout(()=>setShowLogin(true), 3000);
    return ()=>clearTimeout(t);
  },[]);
  return (
    <div style={{padding:"1rem"}}>
      <h1>PokéShop</h1>
      <p>Slider goes here…</p>
      {showLogin && <div style={{border:"1px solid #ccc", padding:"1rem"}}>Login / Create Account modal</div>}
    </div>
  );
}
