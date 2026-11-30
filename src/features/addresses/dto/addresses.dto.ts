import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';
export class CreateAddressDto {
 @ApiProperty() @IsString() @Length(1,50) label:string;
 @ApiProperty() @IsString() @Length(1,100) city:string;
 @ApiProperty() @IsString() @Length(1,250) street:string;
 @ApiProperty() @IsString() @Length(5,30) phone:string;
}
export class UpdateAddressDto extends PartialType(CreateAddressDto) {}
