// import { PaymentMethod, OrderItem } from "@prisma/client";

export interface IDispensaryCounter {
  inventoryId: string;
  pharmacyId: string;
  itemName?: string;
  category?: string;
  brand?: string;
  dosageStrengthNumber?: number;
  dosageStrengthUnit?: string;
  quantity?: number;
  price?: number;
  picture?: string;
  available: boolean;
}

export interface IMarketPlace {}

export interface IPrescription {
  id: string;
  date: string;
  uploadName: string;
  pharmacyName: string;
  dispensedStatus: string;
  quotedStatus: string;
  amount: number;
  accepted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  Patient: string;
}

export interface IOrder {
  pharmacyId: string;
  name?: string;
  mobileNumber?: string;
  email?: string;
  address?: string;
  zip?: string;
  city?: string;
  state?: string;
  localGovernment?: string;
  deliveryNote?: string;
  deliveryDate: Date;

  subtotal: number;
  discount: number;
  VAT: number;
  total: number;
  orderStatus: string;
  // paymentMethod: PaymentMethod;
  // orderItem: OrderItem[];
}

