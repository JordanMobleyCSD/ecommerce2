import { Link } from "react-router-dom";
export default function Navbar(){
  return (
    <nav style={{padding:"1rem",display:"flex",gap:"1rem",borderBottom:"1px solid #eee"}}>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/collection">My Collection</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
