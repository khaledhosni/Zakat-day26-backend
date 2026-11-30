import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, Length, Matches } from 'class-validator';
export class CreateCategoryDto {
 @ApiProperty() @IsString() @Length(1,100) name:string;
 @ApiProperty() @IsString() @Length(1,100) @Matches(/^[a-z0-9-]+$/) slug:string;
}
export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
