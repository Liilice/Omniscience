import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { RoadmapsModule } from './roadmaps/roadmaps.module';
import { CoursesModule } from './courses/courses.module';
import { Neos4jModule } from './neos4j/neos4j.module';

import { User } from './users/entities/user.entity';
import { Roadmap } from './roadmaps/entities/roadmap.entity';
import { Course } from './courses/entities/course.entity';
import { HistoryModule } from './history/history.module';
import { History } from './history/entities/history.entity';
import { PerformanceModule } from './performance/performance.module';
import { Performance } from './performance/entities/performance.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [User, Roadmap, Course, History, Performance],
      synchronize: true,
    }),

    UsersModule,
    AuthModule,
    RoadmapsModule,
    CoursesModule,
    Neos4jModule,
    HistoryModule,
    PerformanceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
