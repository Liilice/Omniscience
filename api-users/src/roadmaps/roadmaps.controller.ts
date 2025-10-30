import {
  Controller,
  Get,
  Param,
  Delete,
  UseGuards,
  Req,
  Patch,
  Body,
} from '@nestjs/common';
import { RoadmapsService } from './roadmaps.service';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';

// @UseGuards(AuthGuard)
// @ApiBearerAuth('access-token')
@Controller('roadmaps')
export class RoadmapsController {
  constructor(private readonly roadmapsService: RoadmapsService) {}

  @ApiOperation({
    description: 'List roadmaps',
    summary: 'Fetch a list of roadmap',
  })
  @Get()
  findAll() {
    return this.roadmapsService.findAll();
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Describe a user roadmap',
    summary: 'Describe a user roadmap',
  })
  @Patch(`users`)
  userRoadmap(@Req() req: any, @Body() topicID: number) {
    const userId = req.user.sub;
    console.log('topicID', topicID);
    return this.roadmapsService.userRoadmap(userId, topicID);
  }

  @ApiOperation({
    description: 'Describe a roadmap',
    summary: 'Describe a roadmap',
  })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.roadmapsService.findOne(+id);
  }

  @ApiOperation({
    description: 'Describe a user roadmap',
    summary: 'Describe a user roadmap',
  })
  @Get('user/:id')
  findOneByUser(@Param('id') id: string) {
    return this.roadmapsService.findOneByUser(id);
  }

  @ApiOperation({
    description: 'Remove a roadmap',
    summary: 'Remove an existing roadmap',
  })
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.roadmapsService.remove(+id);
  }
}
