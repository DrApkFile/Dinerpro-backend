export interface IPartner {
  id?: string;
  providerId: string;
  partnerName: string;
  partnerId: string;
  partnerType: string;
  partnerPhoneNumber: string;
  partnerEmail: string;
  contactPersonName: string;
  contactPersonNumber: string;
  contactPersonEmail: string;
  status: "active" | "inactive";
  note?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
