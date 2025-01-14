import { BadRequestError } from "../exceptions";
import { prisma } from "../database";
import { IUser } from "../interfaces";

class UserService {
  public async getAllUsers(skip: number, limit: number): Promise<IUser[]> {
    return await prisma.user.findMany({
      skip,
      take: limit,
    });
  }

  public async getUserById(id: string): Promise<IUser | null> {
    try {
      const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: { roles: true, providers: true },
    });
    return { ...user, password: undefined, refreshTokens: undefined };
    } catch(error) {throw new BadRequestError(`Error fetching user: ${error.message}`);}
  }

  public async getUser(filter: object): Promise<IUser | null> {
    const user = await prisma.user.findFirst({
      where: filter,
      include: { roles: true, providers: true },
    });
    return user;
  }

  public async createUser(data: IUser): Promise<IUser> {
    return await prisma.user.create({
      data: {
        ...data,
        roles: {},
        providers: {},
      },
    });
  }

  public async updateUser(id: string, data: object): Promise<IUser> {
    const user = await prisma.user.update({
      where: {
        id,
      },
      data,
    });
    return user;
  }

  public async deleteUser(id: string): Promise<IUser | null> {
    const user = await prisma.user.delete({
      where: {
        id,
      },
    });
    return user;
  }
}

export default UserService;
