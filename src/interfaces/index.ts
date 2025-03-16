import { IUser, Role } from "./user.interface";
import { IProvider, IStaff, IStaffInvite } from "./provider.interface";
import { IReport } from "./report.interface";
import {
  IPatient,
  IAppointment,
  IDocument,
  IMedicalHistory,
  INotes,
} from "./patient.interface";

import {
  IInventory,
  IClients,
  IPayments,
  IProcurements,
} from "./manager.interface";

import {
  IMarketPlace,
  IDispensaryCounter,
  IPrescription,
  IOrder,
} from "./inbounds.interface";

import { IInvoice } from "./billing.interface";
import { IPartner } from "./partner.interface";

export {
  IProvider,
  IStaff,
  IStaffInvite,
  IUser,
  Role,
  IInventory,
  IClients,
  IPayments,
  IProcurements,
  IMarketPlace,
  IDispensaryCounter,
  IPrescription,
  IOrder,
  IReport,
  IPatient,
  IAppointment,
  IDocument,
  IMedicalHistory,
  INotes,
  IInvoice,
  IPartner,
};

export interface ICustomer {
  id?: string;
  name: string;
  subject: string;
  time: string;
  emailBody: string;
  createdAt?: Date;
  updatedAt?: Date;
}

