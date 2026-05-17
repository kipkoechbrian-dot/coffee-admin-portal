import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#8b6f5a",
        color: "white",
      }}
    >
      <Link to="/">Home</Link>
      <Link to="/products">Shop</Link>
      <Link to="/add-product">Admin Portal</Link>
    </div>
  );
}