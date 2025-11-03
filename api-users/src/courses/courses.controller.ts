import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  NotFoundException,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @ApiOperation({
    description: 'List courses',
    summary: 'Fetch a list of courses',
  })
  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  @ApiOperation({
    description: 'Describe a user course',
    summary: 'Describe a user course',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.coursesService.findOne(+id);
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Create a user course',
    summary: 'Create a user course',
  })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createCourseDto: CreateCourseDto, @Req() req: any) {
    const userUid = req.user.sub;
    const course = await this.coursesService.create(createCourseDto, userUid);
    return {
      statusCode: HttpStatus.CREATED,
      data: course,
    };
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Patch a user course',
    summary: 'Patch a user course',
  })
  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateCourseDto: UpdateCourseDto,
    @Req() req: any,
  ) {
    const userUid = req.user.sub;
    return this.coursesService.update(+id, updateCourseDto, userUid);
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Remove a user course',
    summary: 'Remove a user course',
  })
  @Delete(':id')
  remove(@Param('id') id: number, @Req() req: any) {
    const userUid = req.user.sub;
    return this.coursesService.remove(+id, userUid);
  }
}
