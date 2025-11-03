import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResetPasswordDto } from './dto/resetPassword.dto';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { EntityNotFoundError } from 'typeorm';
import { RoadmapsService } from 'src/roadmaps/roadmaps.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { Neos4jService } from 'src/neos4j/neos4j.service';

@ApiTags('👯‍♀️ User API ')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly roadmapService: RoadmapsService,
    private readonly neo4jService: Neos4jService,
  ) {}

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Get user roadmap',
    summary: 'Get user roadmap',
  })
  @Get('courses')
  async getCourses(@Req() req: any) {
    const userUid = req.user.sub;
    const coursesData = await this.roadmapService.findOneByUserCourse(userUid);
    const courseIDS = coursesData.courses.map((course: any) => course.courseId);
    const topicDatas = await this.neo4jService.findTopicById(courseIDS);

    const newData = coursesData.courses.map((item) => {
      const courseDonnes = topicDatas.find(
        (topic) => topic.id === item.courseId,
      );
      return { ...item, courseTitle: courseDonnes.title };
    });
    return newData;
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Get user log data',
    summary: 'Get user log data',
  })
  @Get('ownData')
  async getOwnData(@Req() req: any) {
    const userUid = req.user.sub;
    const userData = await this.usersService.findOne(userUid);
    const coursesData = await this.roadmapService.findOneByUserCourse(userUid);
    const score = coursesData.courses.reduce(
      (acc, item) => acc + Number(item.scoreObtained),
      0,
    );
    return { ...userData, score };
  }

  @ApiOperation({ description: 'List users', summary: 'Fetch a list of users' })
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @ApiOperation({
    description: 'Describe a user',
    summary: 'Describe a user',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @ApiOperation({
    description: 'Create a new user',
    summary: 'Create a new user',
  })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    description: 'Update user info ',
    summary: 'Update user info',
  })
  @Patch()
  update(@Body() updateUserDto: UpdateUserDto, @Req() req: any) {
    const userUid = req.user.sub;
    return this.usersService.update(userUid, updateUserDto);
  }

  @ApiOperation({
    description: 'Reset user password',
    summary: 'Reset user password',
  })
  @Post('resetPasssord')
  resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.usersService.resetPassword(resetPasswordDto);
  }

  @ApiOperation({
    description: 'Remove a user',
    summary: 'Remove an existing user',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    try {
      return this.usersService.remove(id);
    } catch (exception) {
      if (exception instanceof EntityNotFoundError) {
        throw new NotFoundException(`No user with id ${id}`);
      }
      throw exception;
    }
  }
}
