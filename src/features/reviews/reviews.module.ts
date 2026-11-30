import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ReviewsRepository } from './reviews.repository';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
@Module({ imports: [AuthModule], providers: [ReviewsRepository, ReviewsService], controllers: [ReviewsController] })
export class ReviewsModule {}
