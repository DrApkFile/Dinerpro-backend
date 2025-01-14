import { InviteStatus, ProviderType } from "@prisma/client";
import { IInventory, IProcurements } from "./manager.interface";

export interface IProvider {
  id?: string;
  provider_name: string;
  provider_type: ProviderType;
  provider_address: string;
  medical_license_id: string;
  user_id: string;
  staffs?: IStaff[];
  staff_invitations?: IStaffInvite[];
  // patients?: IUser[];
  // appointments?: Appointment[];
  inventory?: IInventory[];
  procurement?: IProcurements[];
}

export interface IStaff {
  staff_id?: string;
  start_date: Date;
  engagement_end?: Date;
  // attendance_id: string;
  provider_id: string;
  user_id: string;
  // leave?: string[];
  // attendance?: string[];
}

export interface IStaffInvite {
  id?: string;
  email: string;
  provider_id: string;
  is_user: boolean;
  status?: InviteStatus;
}
