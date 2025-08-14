import React, { useEffect, useState } from "react";
import { getCheckoutSummary, placeOrder } from "../api";
import { useNavigate } from "react-router-dom";

enum PaymentMethod {
  CASH_ON_DELIVERY = "CASH_ON_DELIVERY",
  ONLINE = "ONLINE",
}

export default function CheckoutView() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PaymentMethod.CASH_ON_DELIVERY
  );
  const [items, setItems] = useState<any>();
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    getCheckoutSummary(1).then(setItems);
  }, []);
  console.log(items);


  useEffect(() => {
    if (items?.items?.length) {
      const total = items.items.reduce(
        (sum:any, item:any) => sum + (item?.product?.price || 0) * (item?.quantity || 0),
        0
      );
      setTotalAmount(total);
    } else {
      setTotalAmount(0);
    }
  }, [items]);

  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    try {
      alert(`Selected Payment Method: ${paymentMethod}`);
      await placeOrder(1, paymentMethod); // Assuming customerId = 1
      alert("Checkout done!");
      navigate("/"); // Redirect to home page
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Something went wrong while placing the order!");
    }
  };
  return (
    <div className="container">
      <h1>💳 Checkout</h1>
      <p>
        Customer: {items?.customer?.firstName} {items?.customer?.lastName}
      </p>
      <p>Email: {items?.customer?.email}</p>
      <p>Phone: {items?.customer?.phone}</p>
      <p>Address: {items?.customer?.address}</p>

      <h2>Order Summary</h2>
      <div className="card-grid">
        {items?.items?.map((item:any) => (
          <div key={item?.id} className="card">
            <div className="card-content">
              <h3>{item?.product.name}</h3>
              <p>Quantity: {item?.quantity}</p>
              <p>Total: ${item?.product.price * item?.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
      <h2>Grand Total: ${totalAmount}</h2>
      {items?.items?.map((item:any) => (
        <p key={item.id}>
          Total: ${((item?.product?.price || 0) * (item?.quantity || 0)).toFixed(2)}
        </p>
      ))}
    </div>

      {/* Payment Method Selection */}
      <div style={{ margin: "20px 0" }}>
        <label>
          <input
            type="radio"
            name="payment"
            value={PaymentMethod.CASH_ON_DELIVERY}
            checked={paymentMethod === PaymentMethod.CASH_ON_DELIVERY}
            onChange={(e) =>
              setPaymentMethod(e.target.value as PaymentMethod)
            }
          />
          Cash on Delivery
        </label>
        <br />
        <label>
          <input
            type="radio"
            name="payment"
            value={PaymentMethod.ONLINE}
            checked={paymentMethod === PaymentMethod.ONLINE}
            onChange={(e) =>
              setPaymentMethod(e.target.value as PaymentMethod)
            }
          />
          Online
        </label>
      </div>

      <button className="btn" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}