import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max } from 'class-validator';
export class CartItemDto {
 @ApiProperty() @IsInt() @Min(1) productId:number;
 @ApiProperty() @IsInt() @Min(1) @Max(100) quantity:number;
}
