import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ProductsRepository } from './products.repository';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
@Module({ imports: [AuthModule], providers: [ProductsRepository, ProductsService], controllers: [ProductsController] })
export class ProductsModule {}
