import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { CartItemDto } from './dto/cart.dto';
import { BadRequestException } from '@nestjs/common';
@Injectable() export class CartRepository {
 constructor(private db:PrismaService){}
 list(userId:number){return this.db.cartItem.findMany({where:{userId},include:{product:true},orderBy:{id:'asc'}});}
 set(userId:number,dto:CartItemDto){return this.db.$transaction(async tx=>{const p=await tx.product.findUnique({where:{id:dto.productId}});if(!p?.active||p.stock<dto.quantity)throw new BadRequestException('Product unavailable or insufficient stock');return tx.cartItem.upsert({where:{userId_productId:{userId,productId:dto.productId}},create:{...dto,userId},update:{quantity:dto.quantity}});});}
 remove(userId:number,productId:number){return this.db.cartItem.deleteMany({where:{userId,productId}});}
 clear(userId:number){return this.db.cartItem.deleteMany({where:{userId}});}
}
