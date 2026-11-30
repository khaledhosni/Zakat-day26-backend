import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/reviews.dto';
@ApiTags('Reviews') @Controller('reviews') export class ReviewsController {
 constructor(private service:ReviewsService){}
 @Get('product/:id') list(@Param('id',ParseIntPipe) id:number,@Query() q:PaginationDto){return this.service.list(id,q);}
 @Post() @UseGuards(AuthGuard) @Roles('CUSTOMER') @ApiBearerAuth() create(@CurrentUser() u:Principal,@Body() d:CreateReviewDto){return this.service.create(u.id,d);}
 @Delete(':id') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() remove(@Param('id',ParseIntPipe) id:number){return this.service.remove(id);}
}
