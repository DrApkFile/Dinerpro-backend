// import { ReportType } from '@prisma/client';

export interface IReport {
  procurementId: string;
  itemName?: string;
  title?: string;
  quantity?: number;
  supplierName?: string;
  supplierAddress?: string;
  supplierEmail?: string;
  supplierPhone?: string;
  repName?: string;
  // reportType: ReportType
}
