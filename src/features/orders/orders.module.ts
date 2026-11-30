import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { OrdersRepository } from './orders.repository';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
@Module({ imports: [AuthModule], providers: [OrdersRepository, OrdersService], controllers: [OrdersController] })
export class OrdersModule {}
