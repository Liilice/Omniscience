import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { RoadmapsService } from './roadmaps.service';
import { CreateRoadmapDto } from './dto/create-roadmap.dto';
import { UpdateRoadmapDto } from './dto/update-roadmap.dto';
import { ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';

// @UseGuards(AuthGuard)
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
