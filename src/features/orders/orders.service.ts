import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { PaginationDto } from '../../common/pagination.dto';
@Injectable() export class OrdersService {
 constructor(private repo:OrdersRepository){}
 list(q:PaginationDto,u?:number){return this.repo.list(q,u);} async find(id:number,u?:number){const order=await this.repo.find(id,u);if(!order)throw new NotFoundException();return order;}
 checkout(u:number,a:number){return this.repo.checkout(u,a);} transition(id:number,status:string,u?:number){return this.repo.transition(id,status,u);}
}
