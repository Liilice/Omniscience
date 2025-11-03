import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { Neos4jService } from './neos4j.service';

@Controller('neos4j')
export class Neos4jController {
  constructor(private readonly neos4jService: Neos4jService) {}

  // @Post('topics/')
  // // findTopicById(@Body() body: { ids: (string | number)[] }) {
  // //   // const ids = body.ids.map((id) => id.toString());
  // //   // const topics = this.neo4jTopics.filter((topic) =>
  // //   //   ids.includes(topic.id.toString()),
  // //   // );
  // //   // return topics;
  // // }
}
