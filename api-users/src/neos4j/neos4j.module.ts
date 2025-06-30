import { Module } from '@nestjs/common';
import { Neos4jService } from './neos4j.service';
import { Neos4jController } from './neos4j.controller';

@Module({
  controllers: [Neos4jController],
  providers: [Neos4jService],
  exports: [Neos4jService],
})
export class Neos4jModule {}
