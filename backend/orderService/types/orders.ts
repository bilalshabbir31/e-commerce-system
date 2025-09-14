export interface Order {
  userId: number;
  status: string;
  totalAmount: number;
  orderItems: any[]
}
