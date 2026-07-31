import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export interface CartItem {
  productId: number;
  quantity: number;
}

export class ECommerceService {
  // Query Products with Pagination (take, skip) and Filtering (where)
  public async getProducts(page = 1, limit = 10, category?: string) {
    const skip = (page - 1) * limit;
    const where: any = {};
    if (category) {
      where.name = { contains: category };
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        take: limit,
        skip: skip,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ]);

    return { products, total, page, totalPages: Math.ceil(total / limit) };
  }

  // Create User with Nested Order Writes
  public async createUser(name: string, email: string) {
    return prisma.user.create({
      data: { name, email }
    });
  }

  // Create Product
  public async createProduct(name: string, description: string, price: number, stock: number) {
    return prisma.product.create({
      data: { name, description, price, stock }
    });
  }

  // Bonus Requirement: Atomic Checkout Transaction inside Prisma $transaction block
  public async executeAtomicCheckout(userId: number, items: CartItem[]) {
    return prisma.$transaction(async (tx) => {
      // 1. Verify User Exists
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) {
        throw new Error(`User with ID ${userId} does not exist.`);
      }

      let totalAmount = 0;
      const orderItemsToCreate: { productId: number; quantity: number; price: number }[] = [];

      // 2. Validate and deduct inventory for each product atomically
      for (const item of items) {
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) {
          throw new Error(`Product ID ${item.productId} not found.`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for '${product.name}'. Required: ${item.quantity}, Available: ${product.stock}`);
        }

        // Deduct Inventory
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: product.stock - item.quantity }
        });

        const itemTotal = product.price * item.quantity;
        totalAmount += itemTotal;

        orderItemsToCreate.push({
          productId: item.productId,
          quantity: item.quantity,
          price: product.price
        });
      }

      // 3. Create Order with Nested OrderItems Writes
      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount,
          status: 'COMPLETED',
          items: {
            create: orderItemsToCreate
          }
        },
        include: {
          items: {
            include: {
              product: true
            }
          },
          user: true
        }
      });

      return newOrder;
    });
  }

  // Get User Orders with Relational Include
  public async getUserOrders(userId: number) {
    return prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: { product: true }
        }
      }
    });
  }
}

export const eCommerceService = new ECommerceService();
