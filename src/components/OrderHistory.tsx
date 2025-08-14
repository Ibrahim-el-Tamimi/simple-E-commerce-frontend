import React, { useEffect, useState } from "react";
import { getOrderHistory } from "../api";
import { Order } from "../types";

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getOrderHistory(1)
      .then((data) => {
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          console.error("Unexpected response:", data);
          setOrders([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setOrders([]);
      });
  }, []);

  return (
    <div>
      <h2>Order History</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <ul>
          {orders.map((o) => (
            <li key={o.id}>
              {o.orderDate} - ${o.totalAmount} - {o.paymentMethod}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderHistory;
