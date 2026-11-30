import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CategoriesRepository } from './categories.repository';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
@Module({ imports: [AuthModule], providers: [CategoriesRepository, CategoriesService], controllers: [CategoriesController] })
export class CategoriesModule {}
