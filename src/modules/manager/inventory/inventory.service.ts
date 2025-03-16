import { PrismaClient } from "@prisma/client";
import { NotFoundError } from "../../../exceptions";
import { IInventory } from "../../../interfaces";

const prisma = new PrismaClient();

class InventoryService {
  public async getAllItems(): Promise<IInventory[]> {
    return await prisma.inventory.findMany();
  }

  public async getItemById(id: string): Promise<IInventory | null> {
    const item = await prisma.inventory.findUnique({ where: { id } });
    if (!item) throw new NotFoundError("Item not found");
    return item;
  }

  public async createItem(data: IInventory): Promise<IInventory> {
    return await prisma.inventory.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });
  }

  public async updateItem(id: string, data: Partial<IInventory>): Promise<IInventory> {
    const item = await prisma.inventory.findUnique({ where: { id } });
    if (!item) throw new NotFoundError("Item not found");

    return await prisma.inventory.update({
      where: { id },
      data,
    });
  }

  public async deleteItem(id: string): Promise<void> {
    const item = await prisma.inventory.findUnique({ where: { id } });
    if (!item) throw new NotFoundError("Item not found");

    await prisma.inventory.delete({ where: { id } });
  }

  public async whereOne(where: any): Promise<IInventory | null> {
    return await prisma.inventory.findUnique({ where });
  }
}

export default InventoryService;