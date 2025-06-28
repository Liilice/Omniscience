import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import * as dotenv from 'dotenv';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity'
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { RoadmapsModule } from './roadmaps/roadmaps.module';
import { Roadmap } from './roadmaps/entities/roadmap.entity';
import { CoursesModule } from './courses/courses.module';
import { Course } from './courses/entities/course.entity';
import { Neos4jModule } from './neos4j/neos4j.module';
dotenv.config();

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT!, 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Roadmap, Course],
    synchronize: true,
  }), UsersModule, ConfigModule.forRoot(), AuthModule, RoadmapsModule, CoursesModule, Neos4jModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
