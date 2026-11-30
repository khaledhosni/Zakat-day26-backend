import { Injectable, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { createHash, randomUUID } from 'node:crypto';
import { AuthRepository } from './auth.repository';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { hashPassword, verifyPassword } from './password';
export type TokenClaims = { sub: number; typ: 'access' | 'refresh'; jti?: string };
export const tokenHash = (s: string) => createHash('sha256').update(s).digest('hex');
@Injectable()
export class AuthService implements OnModuleInit {
  constructor(private repo: AuthRepository, private jwt: JwtService, private config: ConfigService) {}
  onModuleInit() {
    const a = this.secret('access'), r = this.secret('refresh');
    if (a.length < 32 || r.length < 32 || a === r || a.startsWith('replace-') || r.startsWith('replace-')) throw new Error('Configure two different random JWT secrets (32+ characters)');
  }
  private secret(type: 'access' | 'refresh') { return this.config.getOrThrow<string>(type === 'access' ? 'JWT_ACCESS_SECRET' : 'JWT_REFRESH_SECRET'); }
  async verify(token: string, typ: 'access' | 'refresh') {
    try {
      const c = await this.jwt.verifyAsync<TokenClaims>(token, { secret: this.secret(typ), algorithms: ['HS256'] });
      if (c.typ !== typ || !Number.isInteger(c.sub) || (typ === 'refresh' && !c.jti)) throw new Error();
      return c;
    } catch { throw new UnauthorizedException('Invalid or expired token'); }
  }
  private async pair(userId: number) {
    const id = randomUUID();
    const accessToken = await this.jwt.signAsync({ sub: userId, typ: 'access' }, { secret: this.secret('access'), expiresIn: 900, algorithm: 'HS256' });
    const refreshToken = await this.jwt.signAsync({ sub: userId, typ: 'refresh', jti: id }, { secret: this.secret('refresh'), expiresIn: 604800, algorithm: 'HS256' });
    return { tokens: { accessToken, refreshToken, tokenType: 'Bearer', expiresIn: 900 }, session: { id, userId, tokenHash: tokenHash(refreshToken), expiresAt: new Date(Date.now() + 604800000) } };
  }
  private async issue(id: number) { const p = await this.pair(id); await this.repo.createSession(p.session); return p.tokens; }
  async login(dto: LoginDto) {
    const u = await this.repo.findUser(dto.email.toLowerCase());
    if (!u || !u.active || !await verifyPassword(dto.password, u.passwordHash)) throw new UnauthorizedException('Invalid credentials');
    return this.issue(u.id);
  }
  async register(dto: RegisterDto) { const u = await this.repo.createUser(dto.email.toLowerCase(), dto.name, await hashPassword(dto.password)); return this.issue(u.id); }
  async refresh(token: string) {
    const c = await this.verify(token, 'refresh'); const u = await this.repo.user(c.sub);
    if (!u?.active) throw new UnauthorizedException();
    const p = await this.pair(c.sub);
    if (!await this.repo.rotate(c.jti!, c.sub, tokenHash(token), p.session)) throw new UnauthorizedException('Refresh token already used or revoked');
    return p.tokens;
  }
  async logout(token: string) { const c = await this.verify(token, 'refresh'); await this.repo.revoke(c.jti!, c.sub, tokenHash(token)); return { message: 'Logged out' }; }
  async current(id: number) { const u = await this.repo.user(id); if (!u?.active) throw new UnauthorizedException(); return { id: u.id, email: u.email, name: u.name, role: u.role }; }
}
