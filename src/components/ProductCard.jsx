import { useState } from "react";

export default function ProductCard({ product, onUpdate }) {
  const [price, setPrice] = useState(product.price);

  function handleUpdate() {
    fetch(`http://localhost:3001/coffee/${product.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        price: Number(price),
      }),
    })
      .then((res) => res.json())
      .then((updatedProduct) => onUpdate(updatedProduct));
  }

  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p>
        <strong>Origin:</strong> {product.origin}
      </p>

      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleUpdate}>
        Update Price
      </button>
    </div>
  );
}