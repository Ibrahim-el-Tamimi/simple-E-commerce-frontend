import React, { useEffect, useState } from "react";
import { getCart } from "../api";
import { CartItem } from "../types";
import { Link } from "react-router-dom";

const Cart: React.FC = () => {
  const [cart, setItems] = useState<CartItem[]>([]);

  console.log("Tamimiiiiiii")
  useEffect(() => {
    getCart(1).then(setItems);
    getCart(1).then(res=>console.log(res));
  }, []);

  console.log(cart)
  return (
    <div className="container">
      <h1>🛍 Your Cart</h1>
      {/* <div className="card-grid">
        {cart?.items?.map((item) => (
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
      </div> */}
      {/* <h2>💰 Grand Total: ${totalAmount}</h2> */}
      <Link to="/checkout">
        <button className="btn checkout-btn">Proceed to Checkout</button>
      </Link>
    </div>
  );
};

export default Cart;
