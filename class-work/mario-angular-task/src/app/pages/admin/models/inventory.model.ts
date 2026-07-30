export interface Inventory {
  id: number;
  name: string;
  description: string;
  price: number;
  status: 'Active' | 'Out of Stock';
}