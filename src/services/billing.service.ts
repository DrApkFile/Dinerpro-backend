import { BadRequestError } from "../exceptions";
import { prisma } from "../database";
import { IInvoice } from "../interfaces";

class BillingService {
  public async getAllInvoices(
    skip: number,
    limit: number
  ): Promise<IInvoice[]> {
    const invoices = await prisma.invoice.findMany({
      skip,
      take: limit,
      include: { Patient: true },
    });
    return invoices;
  }

  public async getInvoiceById(invoice_id: string): Promise<IInvoice | null> {
    try {
      const invoice = await prisma.invoice.findUnique({
        where: { invoice_id },
        include: { Patient: true },
      });

      return invoice || null;
    } catch (error) {
      throw new BadRequestError(`Error fetching invoice: ${error.message}`);
    }
  }

  public async createInvoice(data: IInvoice): Promise<IInvoice> {
    const invoice = await prisma.invoice.create({ data });
    return invoice;
  }

  public async updateInvoice(
    invoice_id: string,
    data: object
  ): Promise<IInvoice> {
    const invoice = await prisma.invoice.update({
      where: { invoice_id },
      data,
    });
    return invoice;
  }

  public async deleteInvoice(invoice_id: string): Promise<IInvoice | null> {
    const invoice = await prisma.invoice.delete({
      where: { invoice_id },
    });
    return invoice;
  }
}

export default BillingService;
