import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/products.dto';
@ApiTags('Products') @Controller('products') export class ProductsController {
 constructor(private service:ProductsService){}
 @Get() list(@Query() q:ProductQueryDto){return this.service.list(q);}
 @Get('admin') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() admin(@Query() q:ProductQueryDto){return this.service.list(q,true);}
 @Get(':id') find(@Param('id',ParseIntPipe) id:number){return this.service.find(id);}
 @Post() @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() create(@Body() dto:CreateProductDto){return this.service.create(dto);}
 @Patch(':id') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateProductDto){return this.service.update(id,dto);}
 @Delete(':id') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() remove(@Param('id',ParseIntPipe) id:number){return this.service.remove(id);}
}
