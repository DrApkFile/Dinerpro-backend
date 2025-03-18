import { BadRequestError } from "../exceptions";
import { prisma } from "../database";
import { IUser } from "../interfaces";
import { UserRole } from "@prisma/client";

class UserService {
  private removeSensitiveFields(user: any) {
    const { password, refreshTokens, ...userWithoutSensitiveData } = user;
    return userWithoutSensitiveData;
  }

  public async getAllUsers(skip: number, limit: number): Promise<IUser[]> {
    const users = await prisma.user.findMany({
      skip,
      take: limit,
    });
    return users.map(this.removeSensitiveFields);
  }

  public async getUserById(id: string): Promise<IUser | null> {
    try {
      const user = await prisma.user.findUnique({
        where: {
          id,
        },
        // include: { roles: true, providers: true },
      });

      if (user) {
        return this.removeSensitiveFields(user);
      }
      return null;
    } catch (error) {
      throw new BadRequestError(`Error fetching user: ${error.message}`);
    }
  }

  public async getUser(filter: object): Promise<IUser | null> {
    const user = await prisma.user.findFirst({
      where: filter,
      include: { roles: true, providers: true },
    });

    if (user) {
      return user;
    }
    return null;
  }

  public async createUser(data: IUser): Promise<IUser> {
    const user = await prisma.user.create({
      data: {
        ...data,
        roles: { connect: data.roles },
        providers: { connect: data.providers },
        role: data.role as UserRole,
      },
    });
    return this.removeSensitiveFields(user);
  }

  public async updateUser(id: string, data: object): Promise<IUser> {
    const user = await prisma.user.update({
      where: {
        id,
      },
      data,
    });
    return this.removeSensitiveFields(user);
  }

  public async deleteUser(id: string): Promise<IUser | null> {
    const user = await prisma.user.delete({
      where: {
        id,
      },
    });
    return this.removeSensitiveFields(user);
  }
}

export default UserService;
