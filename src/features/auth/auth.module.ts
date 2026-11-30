import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthRepository } from './auth.repository';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthGuard } from './auth.guard';
@Module({ imports: [JwtModule.register({})], controllers: [AuthController], providers: [AuthRepository, AuthService, AuthGuard], exports: [AuthGuard, AuthService] })
export class AuthModule {}
