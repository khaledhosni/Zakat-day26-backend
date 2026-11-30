import { Body, Controller, Post, Get, UseGuards, HttpCode } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, RefreshDto } from './dto/auth.dto';
import { AuthGuard, CurrentUser, Principal } from './auth.guard';
@ApiTags('Auth') @Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}
  @Post('register') register(@Body() dto: RegisterDto) { return this.service.register(dto); }
  @Post('login') @HttpCode(200) login(@Body() dto: LoginDto) { return this.service.login(dto); }
  @Post('refresh') @HttpCode(200) refresh(@Body() dto: RefreshDto) { return this.service.refresh(dto.refreshToken); }
  @Post('logout') @HttpCode(200) logout(@Body() dto: RefreshDto) { return this.service.logout(dto.refreshToken); }
  @Get('me') @ApiBearerAuth() @UseGuards(AuthGuard) me(@CurrentUser() user: Principal) { return user; }
}
