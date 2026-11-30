import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CustomersRepository } from './customers.repository';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
@Module({ imports: [AuthModule], providers: [CustomersRepository, CustomersService], controllers: [CustomersController] })
export class CustomersModule {}
