import { NotFoundError } from "../../../exceptions";
import { prisma } from "../../../database";
import { IInventory } from "../../../interfaces";

class InventoryService {
  public async getAllProducts(
    skip: number,
    limit: number
  ): Promise<IInventory[]> {
    return await prisma.inventory.findMany({
      skip,
      take: limit,
    });
  }

  public async getProductByInventoryId(
    inventory_id: string
  ): Promise<IInventory | null> {
    const product = await prisma.inventory.findUnique({
      where: {
        inventory_id,
      },
    });

    return product;
  }

  public async where(filter: object): Promise<IInventory[]> {
    return await prisma.inventory.findMany({
      where: filter,
    });
  }

  public async whereOne(filter: object): Promise<IInventory | null> {
    return await prisma.inventory.findFirst({
      where: filter,
    });
  }

  public async getProductById(id: string): Promise<IInventory | null> {
    const product = await prisma.inventory.findUnique({
      where: { id },
    });
    if (!product) throw new NotFoundError("Product not found");

    return product;
  }

  public async createProduct(data: IInventory): Promise<IInventory> {
    return await prisma.inventory.create({
      data: {
        ...data,
        quantity: data.quantity,
      },
    });
  }
  public async updateProduct(
    provider_id: string,
    id: string,
    data: object
  ): Promise<IInventory | null> {
    const product = await prisma.inventory.findUnique({
      where: {
        id,
        provider_id,
      },
    });

    if (!product) {
      throw new NotFoundError("Product not found!");
    }

    const updatedProduct = await prisma.inventory.update({
      where: { id, provider_id },
      data,
    });

    return updatedProduct;
  }

  public async deleteProduct(provider_id: string, id: string): Promise<void> {
    const existingInventory = await prisma.inventory.findFirst({
      where: { provider_id, id },
    });

    if (!existingInventory) {
      throw new NotFoundError("Inventory not found with provided ID");
    }

    await prisma.inventory.delete({
      where: { id },
    });
  }

  public async deleteManyProducts(filter: object): Promise<void> {
    await prisma.inventory.deleteMany({
      where: filter,
    });
  }
}

export default InventoryService;
