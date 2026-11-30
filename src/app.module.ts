import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { PrismaModule } from './database/prisma.module';
import { PrismaErrorFilter } from './common/prisma-error.filter';
import { AuthModule } from './features/auth/auth.module';
import { ProductsModule } from './features/products/products.module';
import { CategoriesModule } from './features/categories/categories.module';
import { CustomersModule } from './features/customers/customers.module';
import { AddressesModule } from './features/addresses/addresses.module';
import { CartModule } from './features/cart/cart.module';
import { OrdersModule } from './features/orders/orders.module';
import { ReviewsModule } from './features/reviews/reviews.module';
import { DashboardModule } from './features/dashboard/dashboard.module';
@Module({ imports: [ConfigModule.forRoot({isGlobal:true}), PrismaModule, AuthModule, ProductsModule, CategoriesModule, CustomersModule, AddressesModule, CartModule, OrdersModule, ReviewsModule, DashboardModule], providers:[{provide:APP_FILTER,useClass:PrismaErrorFilter}] })
export class AppModule {}
