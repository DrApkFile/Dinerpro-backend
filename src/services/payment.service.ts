import { prisma } from "../database";
import { IPayments } from "../interfaces";
import { BadRequestError } from "../exceptions";
import axios from "axios";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_URL = process.env.PAYSTACK_URL;

class PaymentService {
  public async getAllPayments(skip: number, limit: number): Promise<IPayments[]> {
    return await prisma.payment.findMany({
      skip,
      take: limit,
    });
  }

  public async getPaymentById(payment_id: string): Promise<IPayments | null> {
    try {
      return await prisma.payment.findUnique({
        where: { id: payment_id },
      });
    } catch (error) {
      throw new BadRequestError(`Error fetching payment: ${error.message}`);
    }
  }

  public async createPayment(data: IPayments): Promise<IPayments> {
    return await prisma.payment.create({
      data,
    });
  }

  public async updatePayment(payment_id: string, data: object): Promise<IPayments> {
    try {
      const paymentExists = await prisma.payment.findUnique({
        where: { id: payment_id },
      });

      if (!paymentExists) {
        throw new BadRequestError("Payment not found.");
      }

      return await prisma.payment.update({
        where: { id: payment_id },
        data,
      });
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }

      throw new BadRequestError(`Error updating payment: ${error.message}`);
    }
  }

  public async deletePayment(payment_id: string): Promise<IPayments | null> {
    try {
      const paymentExists = await prisma.payment.findUnique({
        where: { id: payment_id },
      });

      if (!paymentExists) {
        throw new BadRequestError("Payment not found.");
      }

      return await prisma.payment.delete({
        where: { id: payment_id },
      });
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }

      throw new BadRequestError(`Error deleting payment: ${error.message}`);
    }
  }

  public async initializePayment(data: { email: string; amount: number }): Promise<any> {
    try {
      const response = await axios.post(
        `${PAYSTACK_URL}/transaction/initialize`,
        data,
        {
          headers: {
            Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      throw new BadRequestError(`Error initializing payment: ${error.message}`);
    }
  }
}

export default PaymentService;