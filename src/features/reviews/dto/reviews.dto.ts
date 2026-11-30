import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max, IsString, Length } from 'class-validator';
export class CreateReviewDto {
 @ApiProperty() @IsInt() @Min(1) productId:number;
 @ApiProperty() @IsInt() @Min(1) @Max(5) rating:number;
 @ApiProperty() @IsString() @Length(1,2000) comment:string;
}
