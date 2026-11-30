import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { DashboardRepository } from './dashboard.repository';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
@Module({ imports: [AuthModule], providers: [DashboardRepository, DashboardService], controllers: [DashboardController] })
export class DashboardModule {}
