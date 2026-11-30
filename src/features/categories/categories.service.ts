import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/categories.dto';
@Injectable() export class CategoriesService {
 constructor(private repo:CategoriesRepository){}
 list(){return this.repo.list();} create(dto:CreateCategoryDto){return this.repo.create(dto);} update(id:number,dto:UpdateCategoryDto){return this.repo.update(id,dto);} remove(id:number){return this.repo.remove(id);}
}
