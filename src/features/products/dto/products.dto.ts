import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, IsInt, IsNumber, IsBoolean, IsOptional, Min, Max, Length } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/pagination.dto';
export class CreateProductDto {
 @ApiProperty() @IsString() @Length(1,60) sku: string;
 @ApiProperty() @IsString() @Length(1,200) name: string;
 @ApiProperty() @IsString() @Length(1,5000) description: string;
 @ApiProperty() @IsString() @Length(1,100) brand: string;
 @ApiProperty() @IsNumber({maxDecimalPlaces:2}) @Min(0) @Max(99999999) price: number;
 @ApiProperty() @IsInt() @Min(0) @Max(1000000) stock: number;
 @ApiProperty() @IsInt() @Min(1) categoryId: number;
}
export class UpdateProductDto extends PartialType(CreateProductDto) {
 @ApiPropertyOptional() @IsOptional() @IsBoolean() active?: boolean;
}
export class ProductQueryDto extends PaginationDto {
 @ApiPropertyOptional() @IsOptional() @IsString() @Length(1,100) search?: string;
 @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() @Min(1) categoryId?: number;
}
