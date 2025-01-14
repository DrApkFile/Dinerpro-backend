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

export interface IPrescriptions {
  prescription_id: string;
  medication: string;
  dosage: string;
  patient_id: string;
  createdAt?: Date;
  updatedAt?: Date;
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
