import { Body, Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard, Roles, CurrentUser, Principal } from '../auth/auth.guard';
import { PaginationDto } from '../../common/pagination.dto';
import { DashboardService } from './dashboard.service';
import { DashboardQueryDto } from './dto/dashboard.dto';
@ApiTags('Dashboard') @Controller('dashboard') @UseGuards(AuthGuard) @Roles('ADMIN') @ApiBearerAuth() export class DashboardController {constructor(private service:DashboardService){} @Get() summary(@Query() q:DashboardQueryDto){return this.service.summary(q);}}
