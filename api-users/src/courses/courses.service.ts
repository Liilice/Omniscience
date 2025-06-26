import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { User } from 'src/users/entities/user.entity';
import { RoadmapsService } from 'src/roadmaps/roadmaps.service';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    @InjectRepository(Roadmap)
    private roadmapRepository: Repository<Roadmap>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private readonly roadmapsService: RoadmapsService,
  ) {}

  async findAll() {
    return await this.courseRepository.find({
      relations: ['roadmap'],
    });
  }

  async findOne(id: number): Promise<Course> {
    return await this.courseRepository.findOneOrFail({
      where: { id },
      relations: ['roadmap'],
    });
  }

  async create(
    createCourseDto: CreateCourseDto,
    userUid: string,
  ): Promise<Course> {
    const existingUser = await this.userRepository.findOneBy({ id: userUid });

    if (!existingUser)
      throw new NotFoundException(`No user with uuid ${userUid}`);

    const userRoadmap = await this.roadmapsService.findOneByUser(
      existingUser.id,
    );

    const course = this.courseRepository.create({
      ...createCourseDto,
      roadmap: userRoadmap,
    });

    const courseSaved = await this.courseRepository.save(course);

    userRoadmap.courses = [...(userRoadmap.courses || []), courseSaved];

    await this.roadmapRepository.save(userRoadmap);

    return courseSaved;
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
