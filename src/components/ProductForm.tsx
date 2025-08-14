import React, { useState } from "react";
import { addProduct } from "../api";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addProduct({
      name,
      description,
      price: parseFloat(price),
      stock: parseInt(stock),
      imageUrl
    });
    alert("Product added!");
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setImageUrl("");
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3 className="form-title">Add Product</h3>

      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required className="form-input" />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required className="form-input" />
      <input value={price} type="number" step="0.01" onChange={(e) => setPrice(e.target.value)} placeholder="Price" required className="form-input" />
      <input value={stock} type="number" onChange={(e) => setStock(e.target.value)} placeholder="Stock" required className="form-input" />
      <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL" className="form-input" />

      <button type="submit" className="form-button">Add</button>
    </form>
  );
};
export{};
