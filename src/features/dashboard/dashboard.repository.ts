import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { Prisma } from "../../generated/prisma/client";
import { PaginationDto, pageArgs } from "../../common/pagination.dto";
import { DashboardQueryDto } from "./dto/dashboard.dto";
@Injectable()
export class DashboardRepository {
  constructor(private db: PrismaService) {}

  //   async summary(q: DashboardQueryDto) {
  //     const where = q.from ? { createdAt: { gte: new Date(q.from) } } : {};
  //     const [customers, products, orders, revenue, statuses, lowStock] =
  //       await this.db.$transaction([
  //         this.db.user.count({ where: { role: "CUSTOMER" } }),
  //         this.db.product.count({ where: { active: true } }),
  //         this.db.order.count({ where }),
  //         this.db.order.aggregate({
  //           where: { ...where, status: "DELIVERED" },
  //           _sum: { total: true },
  //         }),
  //         this.db.order.groupBy({
  //           by: ["status"],
  //           where,
  //           _count: { _all: true },
  //         }),
  //         this.db.product.findMany({
  //           where: { active: true, stock: { lte: 10 } },
  //           orderBy: { stock: "asc" },
  //           take: 20,
  //         }),
  //       ]);
  //     return {
  //       customers,
  //       products,
  //       orders,
  //       deliveredRevenue: revenue._sum.total ?? "0",
  //       statuses,
  //       lowStock,
  //     };
  //   }

  async summary(q: DashboardQueryDto) {
    const where = q.from ? { createdAt: { gte: new Date(q.from) } } : {};

    const [customers, products, orders, revenue, statuses, lowStock] =
      await this.db.$transaction([
        // Count customers
        this.db.user.count({
          where: {
            role: "CUSTOMER",
          },
        }),

        // Count active products
        this.db.product.count({
          where: {
            active: true,
          },
        }),

        // Count orders
        this.db.order.count({
          where,
        }),

        // Calculate delivered orders revenue
        this.db.order.aggregate({
          where: {
            ...where,
            status: "DELIVERED",
          },
          _sum: {
            total: true,
          },
        }),

        // Group orders by status
        this.db.order.groupBy({
          by: ["status"],
          where,
          orderBy: {
            status: "asc",
          },
          _count: {
            _all: true,
          },
        }),

        // Find low-stock products
        this.db.product.findMany({
          where: {
            active: true,
            stock: {
              lte: 10,
            },
          },
          orderBy: {
            stock: "asc",
          },
          take: 20,
        }),
      ]);

    return {
      customers,
      products,
      orders,
      deliveredRevenue: revenue._sum.total ?? "0",
      statuses,
      lowStock,
    };
  }
}
