import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { AuthGuard, Roles, CurrentUser, Principal } from "../auth/auth.guard";
import { PaginationDto } from "../../common/pagination.dto";
import { CustomersService } from "./customers.service";
import { UpdateCustomerDto } from "./dto/customers.dto";
@ApiTags("Customers")
@Controller("customers")
@UseGuards(AuthGuard)
@Roles("ADMIN")
@ApiBearerAuth()
export class CustomersController {
  constructor(private service: CustomersService) {}
  @Get() list(@Query() q: PaginationDto) {
    return this.service.list(q);
  }
  @Get(":id") find(@Param("id", ParseIntPipe) id: number) {
    return this.service.find(id);
  }
  @Patch(":id") update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateCustomerDto,
  ) {
    return this.service.update(id, dto);
  }
}

//
