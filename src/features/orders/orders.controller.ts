import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { OrdersService } from './orders.service';
import { CheckoutDto, UpdateOrderDto } from './dto/orders.dto';
@ApiTags('Orders') @Controller('orders') @UseGuards(AuthGuard) @ApiBearerAuth() export class OrdersController {
 constructor(private service:OrdersService){}
 @Get() @Roles('ADMIN') list(@Query() q:PaginationDto){return this.service.list(q);}
 @Get('my') @Roles('CUSTOMER') my(@CurrentUser() u:Principal,@Query() q:PaginationDto){return this.service.list(q,u.id);}
 @Get(':id') find(@CurrentUser() u:Principal,@Param('id',ParseIntPipe) id:number){return this.service.find(id,u.role==='ADMIN'?undefined:u.id);}
 @Post('checkout') @Roles('CUSTOMER') checkout(@CurrentUser() u:Principal,@Body() d:CheckoutDto){return this.service.checkout(u.id,d.addressId);}
 @Patch(':id/status') @Roles('ADMIN') status(@Param('id',ParseIntPipe) id:number,@Body() d:UpdateOrderDto){return this.service.transition(id,d.status);}
 @Post(':id/cancel') @Roles('CUSTOMER') cancel(@CurrentUser() u:Principal,@Param('id',ParseIntPipe) id:number){return this.service.transition(id,'CANCELLED',u.id);}
}
