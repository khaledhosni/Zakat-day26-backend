import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
export class LoginDto {
  @ApiProperty({ example: 'admin@example.test' }) @IsEmail() @MaxLength(254) email: string;
  @ApiProperty({ example: 'Demo1234!' }) @IsString() @MinLength(8) @MaxLength(128) password: string;
}
export class RegisterDto extends LoginDto {
  @ApiProperty() @IsString() @MinLength(2) @MaxLength(100) name: string;
}
export class RefreshDto {
  @ApiProperty() @IsString() @MaxLength(4096) refreshToken: string;
}
