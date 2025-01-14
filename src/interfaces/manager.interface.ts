// import { Status } from "@prisma/client";

export interface IInventory {
  id?: string;
  inventory_id: string;
  provider_id: string;
  itemName: string;
  category: string;
  brand: string;
  dosageStrengthNumber: number;
  dosageStrengthUnit: string;
  quantity: number;
  price: number;
  alert: boolean;
  alertQuantity?: number;
  // status: Status
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IClients {}

export interface IPayments {}

export interface IProcurements {
  id?: string;
  inventory_id: string;
  provider_id: string;
  itemName: string;
  brand: string;
  quantityNumber: number;
  quantityUnit: string;
}
