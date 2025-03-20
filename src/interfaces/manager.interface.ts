export interface IInventory {
  id?: string;
  inventory_id: string;
  itemName: string;
  category: string;
  brand: string;
  dosageStrengthNumber: number;
  dosageStrengthUnit: string;
  quantity: number;
  price: number;
  alert: boolean;
  alertQuantity?: number;
  provider_id: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IClients {
  clientId: string;
  name: string;
  loyaltyLevel: "Gold" | "Silver" | "Platinum";
  purchaseCount: number;
  lifetimeValue: string;
  status: "Active" | "Inactive";
}

export interface IPayments {
  id?: string;
  orderId: string;
  date: Date;
  paymentId: string;
  amount: string;
  status: string;
  type: string;
}

export interface IProcurements {
  id?: string;
  inventory_id: string;
  provider_id: string;
  itemName: string;
  brand: string;
  quantityNumber: number;
  quantityUnit: string;
}