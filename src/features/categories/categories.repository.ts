import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/categories.dto';
@Injectable() export class CategoriesRepository {
 constructor(private db:PrismaService){}
 list(){return this.db.category.findMany({orderBy:{name:'asc'}});}
 create(dto:CreateCategoryDto){return this.db.category.create({data:dto});}
 update(id:number,dto:UpdateCategoryDto){return this.db.category.update({where:{id},data:dto});}
 remove(id:number){return this.db.category.delete({where:{id}});}
}
