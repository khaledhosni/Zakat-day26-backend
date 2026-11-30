import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, IsIn } from 'class-validator';
export const ORDER_STATUSES = ['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'] as const;
export class CheckoutDto { @ApiProperty() @IsInt() @Min(1) addressId:number; }
export class UpdateOrderDto { @ApiProperty({enum:[...ORDER_STATUSES]}) @IsIn([...ORDER_STATUSES]) status:typeof ORDER_STATUSES[number]; }
