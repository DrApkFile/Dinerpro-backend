import { IProvider, IStaff } from "./provider.interface";

export interface IUser {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role?: string;
  address?: string;
  phone_number?: string;
  date_of_birth?: Date;
  gender?: string;
  // roles?: Role[];
  patient_id?: string;
  staff_id?: string;
  refreshTokens?: string[];
  providers?: IProvider[];
  staffs?: IStaff[];
  resetToken?: string;
  resetTokenExpires?: Date;
}

export interface Role {
  id?: string;
  name: string;
  // users: IUser[]
  createdAt?: Date;
  updatedAt?: Date;
}
