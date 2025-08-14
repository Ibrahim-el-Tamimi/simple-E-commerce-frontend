// src/api.ts
import type { Product, CartItem, Order } from "./types";

const API_BASE = "http://localhost:8080/api";

// // Customers
// export async function addCustomer(customer: Omit<Customer, "id">): Promise<Customer> {
//   const res = await fetch(`${API_BASE}/customers`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(customer),
//   });
//   return res.json();
// }

// Products
export async function addProduct(product: Omit<Product, "id">): Promise<Product> {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`);
  return res.json();
}

// Cart
export async function getCart(customerId: number): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/cart/${customerId}`);
  const data = await res.json();
  return data.items || [];
}
export async function getCheckoutSummary(customerId: number): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/cart/${customerId}`);
  const data = await res.json();
  return data;
}

export async function addToCart(customerId: number, productId: number, quantity: number) {
  const res = await fetch(`${API_BASE}/cart/add?customerId=${customerId}&productId=${productId}&quantity=${quantity}`, {
    method: "POST",
  });
  return res.json();
}


// Orders
export async function getOrderHistory(customerId: number): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/orders/history/${customerId}`);
  return res.json();
}

export async function placeOrder(customerId: number, paymentMethod: string) {
  const res = await fetch(`${API_BASE}/orders/checkout?customerId=${customerId}&paymentMethod=${paymentMethod}`, {
    method: "POST",
  });
  return res.json();
}
