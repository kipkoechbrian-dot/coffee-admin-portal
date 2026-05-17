import { useState, useContext } from "react";
import { ProductContext } from "../context/ProductContext";

export default function ProductForm() {
  const { addProduct } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    origin: "",
    price: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:3001/coffee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        price: Number(formData.price),
      }),
    })
      .then((res) => res.json())
      .then((newProduct) => {
        addProduct(newProduct);

        setFormData({
          name: "",
          description: "",
          origin: "",
          price: "",
        });
      });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Coffee Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        name="origin"
        placeholder="Origin"
        value={formData.origin}
        onChange={handleChange}
      />

      <input
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />

      <button type="submit">
        Add Product
      </button>
    </form>
  );
}