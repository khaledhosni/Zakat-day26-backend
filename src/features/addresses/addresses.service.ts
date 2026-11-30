import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { AddressesRepository } from './addresses.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { CreateAddressDto, UpdateAddressDto } from './dto/addresses.dto';
@Injectable() export class AddressesService {
 constructor(private repo:AddressesRepository){}
 list(u:number){return this.repo.list(u);} create(u:number,d:CreateAddressDto){return this.repo.create(u,d);} update(u:number,id:number,d:UpdateAddressDto){return this.repo.update(u,id,d);} remove(u:number,id:number){return this.repo.remove(u,id);}
}
