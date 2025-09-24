export interface Order {
  userId: number;
  status: string;
  totalAmount: number;
  orderItems: any[]
}

export interface OrderItems {
  productId: string;
  quantity: number;
  unitPrice: number;
}