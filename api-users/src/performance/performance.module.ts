import { Module } from '@nestjs/common';
import { PerformanceService } from './performance.service';
import { PerformanceController } from './performance.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Performance } from './entities/performance.entity';
import { User } from 'src/users/entities/user.entity';
import { Neos4jModule } from 'src/neos4j/neos4j.module';

@Module({
  imports: [TypeOrmModule.forFeature([Performance, User]), Neos4jModule],
  controllers: [PerformanceController],
  providers: [PerformanceService],
  exports: [PerformanceService],
})
export class PerformanceModule {}
