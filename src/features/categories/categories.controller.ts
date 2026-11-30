import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/categories.dto';
@ApiTags('Categories') @Controller('categories') export class CategoriesController {
 constructor(private service:CategoriesService){}
 @Get() list(){return this.service.list();}
 @Post() @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() create(@Body() dto:CreateCategoryDto){return this.service.create(dto);}
 @Patch(':id') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateCategoryDto){return this.service.update(id,dto);}
 @Delete(':id') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() remove(@Param('id',ParseIntPipe) id:number){return this.service.remove(id);}
}
