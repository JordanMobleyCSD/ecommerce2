import { useEffect, useState } from "react";

export default function Products(){
  const [items, setItems] = useState([]);
  const [type, setType] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  useEffect(()=>{
    const params = new URLSearchParams();
    if(type) params.set("type", type);
    if(min) params.set("min", min);
    if(max) params.set("max", max);
    fetch(`/api/products?${params.toString()}`)
      .then(r=>r.json()).then(data=>setItems(data.items||[])).catch(console.error);
  }, [type, min, max]);

  return (
    <div style={{padding:"1rem"}}>
      <h2>Products</h2>
      <div style={{display:"flex",gap:"1rem",margin:"1rem 0"}}>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="">All types</option>
          <option value="single">single</option>
          <option value="booster">booster</option>
          <option value="graded">graded</option>
          <option value="bundle">bundle</option>
        </select>
        <input placeholder="min price (cents)" value={min} onChange={e=>setMin(e.target.value)} />
        <input placeholder="max price (cents)" value={max} onChange={e=>setMax(e.target.value)} />
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"1rem"}}>
        {items.map(p=>(
          <div key={p.id} style={{border:"1px solid #eee",padding:"0.75rem"}}>
            {p.image_url && <img src={p.image_url} alt={p.name} style={{width:"100%",height:180,objectFit:"cover"}}/>}
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div>${(p.price_cents/100).toFixed(2)} · {p.product_type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
