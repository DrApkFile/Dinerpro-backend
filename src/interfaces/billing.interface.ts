export interface IInvoice {
  invoice_id?: string;
  description: string;
  department: string;
  amount: string;
  due_date: Date;
  patient_id: string;
  createdAt?: Date;
  updatedAt?: Date;
}
