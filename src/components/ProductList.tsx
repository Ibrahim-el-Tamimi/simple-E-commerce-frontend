import React, { useEffect, useState } from "react";
import { getProducts, addToCart } from "../api";
import { Product } from "../types";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const handleAddToCart = async (productId: number) => {
    await addToCart(1, productId, 1); // Assuming customerId = 1 for now
    alert("Added to cart!");
  };

  return (
    <div className="container">
      <h1>🛒 Products</h1>
      <div className="card-grid">
        {products?.map((p) => (
          <div key={p?.id} className="card">
            <img src={p?.imageUrl} alt={p?.name} />
            <div className="card-content">
              <h3 className="card-title">{p?.name}</h3>
              <p className="card-desc">{p?.description}</p>
              <p className="card-price">
                ${p?.price} | Stock: {p?.stock}
              </p>
              <button className="btn" onClick={()=>handleAddToCart(p?.id)}>Add to Cart</button>
                          </div>
          </div>
        ))}
      </div>
    </div>
  );
}
