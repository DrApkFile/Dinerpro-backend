export interface IInvoice {
  invoice_id?: string;
  description: string;
  department: string;
  amount: string;
  due_date: Date;
  patient_id: any;
  provider_id?: String;
  createdAt?: Date;
  updatedAt?: Date;
}
