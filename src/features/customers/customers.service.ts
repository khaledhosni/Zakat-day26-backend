import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from "@nestjs/common";
import { CustomersRepository } from "./customers.repository";
import { PaginationDto } from "../../common/pagination.dto";
import { UpdateCustomerDto } from "./dto/customers.dto";
@Injectable()
export class CustomersService {
  constructor(private repo: CustomersRepository) {}
  list(q: PaginationDto) {
    return this.repo.list(q);
  }
  async find(id: number) {
    const u = await this.repo.find(id);
    if (!u) throw new NotFoundException();
    return u;
  }
  update(id: number, dto: UpdateCustomerDto) {
    return this.repo.update(id, dto);
  }
}
