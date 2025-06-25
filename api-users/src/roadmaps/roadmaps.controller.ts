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
  findOne(@Param('id') id: string) {
    return this.roadmapsService.findOne(+id);
  }

  @ApiOperation({
    description: 'Create a new roadmap',
    summary: 'Create a new roadmap',
  })
  @Post()
  create(@Body() createRoadmapDto: CreateRoadmapDto) {
    return this.roadmapsService.create(createRoadmapDto);
  }

  @ApiOperation({
    description: 'Patch a roadmap',
    summary: 'Patch an existing roadmap',
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoadmapDto: UpdateRoadmapDto) {
    return this.roadmapsService.update(+id, updateRoadmapDto);
  }

  @ApiOperation({
    description: 'Remove a course in user roadmap',
    summary: 'Remove a course in an existing user roadmap',
  })
  @Delete('/courseInRoadmap/:id')
  removeCourse(@Param('id') id: string) {
    return this.roadmapsService.removeCourse(+id);
  }

  @ApiOperation({
    description: 'Remove a roadmap',
    summary: 'Remove an existing roadmap',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.roadmapsService.remove(+id);
  }
}
