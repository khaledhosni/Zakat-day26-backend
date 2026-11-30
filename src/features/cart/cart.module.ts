import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CartRepository } from './cart.repository';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
@Module({ imports: [AuthModule], providers: [CartRepository, CartService], controllers: [CartController] })
export class CartModule {}
