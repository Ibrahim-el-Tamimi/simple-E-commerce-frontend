import { useEffect, useState } from "react";
import { getOrderHistory } from "../api";

export default function HistoryView() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    getOrderHistory(1).then(setOrders);
  }, []);

  if (!orders?.length) return <p>Loading order history...</p>;

  const customer = orders?.[0]?.customer;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="orders-container">
      {/* Customer Details */}
      {customer && (
        <div className="customer-info">
          <h2>
            Customer: {customer?.firstName} {customer?.lastName}
          </h2>
          <p>Email: {customer?.email}</p>
          <p>Phone: {customer?.phone}</p>
          <p>Address: {customer?.address}</p>
        </div>
      )}

      {/* Orders Cards */}
      <div className="orders-grid">
  {orders?.map((order) => (
    <div key={order?.id} className="order-card">
      {/* Total Amount */}
      <h3 className="order-amount">
        ${order?.totalAmount?.toFixed(2) ?? "0.00"}
      </h3>

      {/* Payment Method */}
      <p>
        <span className="dot"></span>
        <strong>Payment:</strong>{" "}
        <span
          className={`badge ${
            order?.paymentMethod === "ONLINE" ? "badge-online" : "badge-cash"
          }`}
        >
          {order?.paymentMethod?.replace(/_/g, " ")}
        </span>
      </p>

      {/* Status */}
      <p>
        <span className="dot"></span>
        <strong>Status:</strong>{" "}
        <span
          className={`badge ${
            order?.status === "PENDING"
              ? "badge-pending"
              : order?.status === "COMPLETED"
              ? "badge-completed"
              : "badge-other"
          }`}
        >
          {order?.status}
        </span>
      </p>

      {/* Date */}
      <p>
        <span className="dot"></span>
        <strong>Date:</strong> {formatDate(order?.createdAt)}
      </p>
    </div>
  ))}
</div> 
    </div>
  );
}