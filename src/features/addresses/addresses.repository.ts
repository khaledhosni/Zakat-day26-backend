import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { CreateAddressDto, UpdateAddressDto } from './dto/addresses.dto';
@Injectable() export class AddressesRepository {
 constructor(private db:PrismaService){}
 list(userId:number){return this.db.address.findMany({where:{userId},orderBy:{id:'asc'}});}
 create(userId:number,dto:CreateAddressDto){return this.db.address.create({data:{...dto,userId}});}
 update(userId:number,id:number,dto:UpdateAddressDto){return this.db.address.update({where:{id,userId},data:dto});}
 remove(userId:number,id:number){return this.db.address.delete({where:{id,userId}});}
}
