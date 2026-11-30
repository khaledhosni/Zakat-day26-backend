import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/products.dto';
@Injectable() export class ProductsService {
 constructor(private repo:ProductsRepository){}
 list(q:ProductQueryDto, admin=false){return this.repo.list(q,admin);}
 async find(id:number){const p=await this.repo.find(id);if(!p)throw new NotFoundException('Product not found');return p;}
 create(dto:CreateProductDto){return this.repo.create(dto);}
 update(id:number,dto:UpdateProductDto){return this.repo.update(id,dto);}
 remove(id:number){return this.repo.update(id,{active:false});}
}
