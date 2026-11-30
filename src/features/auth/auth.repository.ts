import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
@Injectable()
export class AuthRepository {
  constructor(private db: PrismaService) {}
  findUser(email: string) { return this.db.user.findUnique({ where: { email } }); }
  createUser(email: string, name: string, passwordHash: string) { return this.db.user.create({ data: { email, name, passwordHash } }); }
  user(id: number) { return this.db.user.findUnique({ where: { id } }); }
  createSession(data: Prisma.RefreshSessionUncheckedCreateInput) { return this.db.refreshSession.create({ data }); }
  rotate(oldId: string, userId: number, tokenHash: string, data: Prisma.RefreshSessionUncheckedCreateInput) {
    return this.db.$transaction(async tx => {
      const result = await tx.refreshSession.updateMany({ where: { id: oldId, userId, tokenHash, revokedAt: null, expiresAt: { gt: new Date() } }, data: { revokedAt: new Date() } });
      if (result.count !== 1) return false;
      await tx.refreshSession.create({ data });
      return true;
    });
  }
  revoke(id: string, userId: number, tokenHash: string) { return this.db.refreshSession.updateMany({ where: { id, userId, tokenHash, revokedAt: null }, data: { revokedAt: new Date() } }); }
}
