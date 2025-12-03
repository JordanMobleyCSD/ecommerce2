import { useEffect, useState } from "react";
export default function Collection(){
  const [items, setItems] = useState([]);
  useEffect(()=>{
    fetch('/api/collections/me').then(r=>r.json()).then(d=>setItems(d.items||[])).catch(console.error);
  },[]);
  return (
    <div style={{padding:"1rem"}}>
      <h2>My Collection</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"1rem"}}>
        {items.map(({product})=>(
          <div key={product.id} style={{border:"1px solid #eee",padding:"0.75rem"}}>
            <img src={product.image_url} alt={product.name} style={{width:"100%",height:180,objectFit:"cover"}}/>
            <h3>{product.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
