// src/types.ts
export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
  }
  
  export interface CartItem {
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
  }
//   export interface Customer {
//     id: number;
//     firstName: string;
//     lastName: string;
//     email: string;
//     phone: string;
//     address: string;
//     password: string;
//   }
  
  export interface Order {
    id: number;
    orderDate: string;
    totalAmount: number;
    paymentMethod: string;
  }