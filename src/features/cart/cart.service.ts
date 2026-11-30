import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { CartRepository } from './cart.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { CartItemDto } from './dto/cart.dto';
@Injectable() export class CartService {
 constructor(private repo:CartRepository){}
 list(u:number){return this.repo.list(u);} set(u:number,d:CartItemDto){return this.repo.set(u,d);} remove(u:number,p:number){return this.repo.remove(u,p);} clear(u:number){return this.repo.clear(u);}
}
