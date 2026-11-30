import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { CartService } from './cart.service';
import { CartItemDto } from './dto/cart.dto';
@ApiTags('Cart') @Controller('cart') @UseGuards(AuthGuard) @Roles('CUSTOMER') @ApiBearerAuth() export class CartController {
 constructor(private service:CartService){}
 @Get() list(@CurrentUser() u:Principal){return this.service.list(u.id);}
 @Post('items') set(@CurrentUser() u:Principal,@Body() d:CartItemDto){return this.service.set(u.id,d);}
 @Delete('items/:productId') remove(@CurrentUser() u:Principal,@Param('productId',ParseIntPipe) p:number){return this.service.remove(u.id,p);}
 @Delete() clear(@CurrentUser() u:Principal){return this.service.clear(u.id);}
}
