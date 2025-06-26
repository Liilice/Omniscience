import { Module } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { User } from 'src/users/entities/user.entity';
import { RoadmapsModule } from 'src/roadmaps/roadmaps.module';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Roadmap, User]), RoadmapsModule],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService]
})
export class CoursesModule {}
