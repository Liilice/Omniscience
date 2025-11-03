import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateRoadmapDto } from './dto/update-roadmap.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Roadmap } from './entities/roadmap.entity';
import { CreateCourseDto } from 'src/courses/dto/create-course.dto';
import { CoursesService } from 'src/courses/courses.service';

@Injectable()
export class RoadmapsService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Roadmap)
    private roadmapRepository: Repository<Roadmap>,
    @Inject(forwardRef(() => CoursesService))
    private readonly coursesService: CoursesService,
  ) {}

  async findAll(): Promise<Roadmap[]> {
    return await this.roadmapRepository.find({
      relations: ['user', 'courses'],
    });
  }

  async userRoadmap(
    userId: string,
    createCourseDto: CreateCourseDto,
  ) {
    const roadmap = await this.roadmapRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true, courses: true },
      order: { courses: { position: 'ASC' } },
    });

    if (!roadmap) {
      throw new NotFoundException(`No roadmap for user ${userId}`);
    }

    const courseExist = roadmap.courses.find(
      (item) => item.courseId === createCourseDto.courseId,
    );
    if (courseExist) {
     return this.coursesService.update(courseExist.id, createCourseDto, userId);
    }

    return this.coursesService.create(createCourseDto, userId);
  }

  async findOne(id: number): Promise<Roadmap> {
    return await this.roadmapRepository.findOneByOrFail({ id });
  }

  async findOneByUser(id: string): Promise<Roadmap> {
    return await this.roadmapRepository.findOneOrFail({
      where: {
        user: { id },
      },
      relations: ['user', 'courses'],
    });
  }

  async findOneByUserProfil(id: string): Promise<Roadmap> {
    return await this.roadmapRepository.findOneOrFail({
      where: {
        user: { id },
      },
      relations: ['user'],
    });
  }

  async findOneByUserCourse(id: string): Promise<Roadmap> {
    return await this.roadmapRepository.findOneOrFail({
      where: {
        user: { id },
      },
      relations: ['courses'],
      order: {
        courses: {
          position: 'ASC',
        },
      },
    });
  }

  async remove(id: number): Promise<void> {
    await this.roadmapRepository.delete(id);
  }

  async getTotalScore () {

  }
}
