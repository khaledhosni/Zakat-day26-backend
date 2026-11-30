import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { AddressesRepository } from './addresses.repository';
import { AddressesService } from './addresses.service';
import { AddressesController } from './addresses.controller';
@Module({ imports: [AuthModule], providers: [AddressesRepository, AddressesService], controllers: [AddressesController] })
export class AddressesModule {}
