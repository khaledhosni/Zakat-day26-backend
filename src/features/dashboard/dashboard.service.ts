import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { DashboardRepository } from './dashboard.repository';
import { PaginationDto } from '../../common/pagination.dto';
import { DashboardQueryDto } from './dto/dashboard.dto';
@Injectable() export class DashboardService {constructor(private repo:DashboardRepository){} summary(q:DashboardQueryDto){return this.repo.summary(q);}}
