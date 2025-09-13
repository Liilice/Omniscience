import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { JwtStrategy } from 'src/auth/jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv';
import { RoadmapsModule } from 'src/roadmaps/roadmaps.module';
import { Neos4jModule } from 'src/neos4j/neos4j.module';
dotenv.config();

@Module({
  imports: [
    RoadmapsModule,
    Neos4jModule,
    TypeOrmModule.forFeature([User, Roadmap]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [UsersController],
  providers: [UsersService, JwtStrategy],
  exports: [UsersService],
})
export class UsersModule {}
