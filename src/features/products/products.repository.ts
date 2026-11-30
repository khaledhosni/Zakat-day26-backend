import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/products.dto';
@Injectable() export class ProductsRepository {
 constructor(private db: PrismaService) {}
 async list(q: ProductQueryDto, admin = false) {
  const where: Prisma.ProductWhereInput = { ...(admin ? {} : {active:true}), categoryId:q.categoryId, ...(q.search ? {OR:[{name:{contains:q.search,mode:'insensitive'}},{brand:{contains:q.search,mode:'insensitive'}}]} : {}) };
  const [data,total] = await this.db.$transaction([this.db.product.findMany({where,...pageArgs(q),orderBy:{id:'asc'},include:{category:true}}),this.db.product.count({where})]);
  return {data,total,page:q.page,limit:q.limit};
 }
 find(id:number) {return this.db.product.findFirst({where:{id,active:true},include:{category:true}});}
 create(dto:CreateProductDto) {return this.db.product.create({data:dto});}
 update(id:number,dto:UpdateProductDto) {return this.db.product.update({where:{id},data:dto});}
}
