import type { MenuItem } from '@/data/menu';

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
};

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type PreOrder = {
  items: OrderItem[];
};

export type Booking = {
  id: string;
  confirmationNumber?: string;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  customer: Customer;
  table: Table;
  preOrder?: PreOrder;
};
