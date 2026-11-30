import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { ReviewsRepository } from './reviews.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { CreateReviewDto } from './dto/reviews.dto';
@Injectable() export class ReviewsService {
 constructor(private repo:ReviewsRepository){}
 list(p:number,q:PaginationDto){return this.repo.list(p,q);} async create(u:number,d:CreateReviewDto){if(!await this.repo.purchased(u,d.productId))throw new BadRequestException('Only delivered purchases can be reviewed');return this.repo.create(u,d);} remove(id:number){return this.repo.remove(id);}
}
