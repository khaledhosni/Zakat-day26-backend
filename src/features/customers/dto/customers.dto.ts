import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';
export class UpdateCustomerDto { @ApiProperty() @IsBoolean() active:boolean; }
