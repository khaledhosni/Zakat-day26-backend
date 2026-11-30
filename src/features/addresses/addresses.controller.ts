import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { AddressesService } from './addresses.service';
import { CreateAddressDto, UpdateAddressDto } from './dto/addresses.dto';
@ApiTags('Addresses') @Controller('addresses') @UseGuards(AuthGuard) @Roles('CUSTOMER') @ApiBearerAuth() export class AddressesController {
 constructor(private service:AddressesService){}
 @Get() list(@CurrentUser() u:Principal){return this.service.list(u.id);}
 @Post() create(@CurrentUser() u:Principal,@Body() d:CreateAddressDto){return this.service.create(u.id,d);}
 @Patch(':id') update(@CurrentUser() u:Principal,@Param('id',ParseIntPipe) id:number,@Body() d:UpdateAddressDto){return this.service.update(u.id,id,d);}
 @Delete(':id') remove(@CurrentUser() u:Principal,@Param('id',ParseIntPipe) id:number){return this.service.remove(u.id,id);}
}
