import React, { useEffect, useState } from "react";
import { getCart } from "../api";
import { CartItem } from "../types";
import { Link } from "react-router-dom";

const CartView: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    getCart(1).then(setItems);
  }, []);

  return (
    <div>
      <h1>🛍 My Cart</h1>
      
      <div className="card-grid">
        {items?.map((item) => (
          <div key={item?.id} className="card">
            <img src={item?.product?.imageUrl} alt={item?.product?.name} />
            <div className="card-content">
              <h3 className="card-title">{item?.product?.name}</h3>
              <p className="card-desc">{item?.product?.description}</p>
              <p>Price: ${item?.product?.price}</p>
              <p>Quantity: {item?.quantity}</p>
              <p>Total: ${item?.product?.price * item?.quantity}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to="/checkout">
        <button className="btn checkout-btn">Proceed to Checkout</button>
      </Link>
    </div>
  );
};

export default CartView;
export{};