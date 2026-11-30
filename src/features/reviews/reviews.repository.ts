import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { CreateReviewDto } from './dto/reviews.dto';
@Injectable() export class ReviewsRepository {
 constructor(private db:PrismaService){}
 list(productId:number,q:PaginationDto){return this.db.review.findMany({where:{productId,product:{active:true}},...pageArgs(q),orderBy:{id:'desc'},select:{id:true,rating:true,comment:true,createdAt:true,user:{select:{name:true}}}});}
 purchased(userId:number,productId:number){return this.db.orderItem.findFirst({where:{productId,order:{userId,status:'DELIVERED'},product:{active:true}}});}
 create(userId:number,d:CreateReviewDto){return this.db.review.create({data:{...d,userId}});}
 remove(id:number){return this.db.review.delete({where:{id}});}
}
