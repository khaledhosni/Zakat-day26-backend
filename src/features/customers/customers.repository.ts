import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { Prisma } from "../../generated/prisma/client";
import { PaginationDto, pageArgs } from "../../common/pagination.dto";
import { UpdateCustomerDto } from "./dto/customers.dto";
const safe = {
  id: true,
  email: true,
  name: true,
  role: true,
  active: true,
  createdAt: true,
} as const;
@Injectable()
export class CustomersRepository {
  constructor(private db: PrismaService) {}
  async list(q: PaginationDto) {
    const where = { role: "CUSTOMER" };
    const [data, total] = await this.db.$transaction([
      this.db.user.findMany({
        where,
        select: safe,
        ...pageArgs(q),
        orderBy: { id: "asc" },
      }),
      this.db.user.count({ where }),
    ]);
    return { data, total, page: q.page, limit: q.limit };
  }
  find(id: number) {
    return this.db.user.findFirst({
      where: { id, role: "CUSTOMER" },
      select: safe,
    });
  }
  async update(id: number, dto: UpdateCustomerDto) {
    return this.db.$transaction(async (tx) => {
      const u = await tx.user.update({
        where: { id, role: "CUSTOMER" },
        data: dto,
        select: safe,
      });
      if (!dto.active)
        await tx.refreshSession.updateMany({
          where: { userId: id, revokedAt: null },
          data: { revokedAt: new Date() },
        });
      return u;
    });
  }
}
