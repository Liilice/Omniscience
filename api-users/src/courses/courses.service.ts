import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { User } from 'src/users/entities/user.entity';
import { RoadmapsService } from 'src/roadmaps/roadmaps.service';
import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { Neos4jService } from 'src/neos4j/neos4j.service';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    @InjectRepository(Roadmap)
    private roadmapRepository: Repository<Roadmap>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @Inject(forwardRef(() => RoadmapsService))
    private readonly roadmapsService: RoadmapsService,
    private readonly neo4jService: Neos4jService,
  ) {}

  async findAll() {
    return await this.courseRepository.find({
      relations: ['roadmap'],
    });
  }

  async findOne(id: number) {
    const course = await this.courseRepository.findOneOrFail({
      where: { id },
      relations: ['roadmap'],
    });

    const data = this.neo4jService.findById(course.courseId);

    const dataReturn = {
      ...course,
      courseId: data,
    };

    return dataReturn;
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

    const courseId = createCourseDto.courseId;
    const exists = userRoadmap.courses.find(
      (course) => course.courseId === courseId,
    );
    if (exists) {
      return exists;
    }

    const course = this.courseRepository.create({
      ...createCourseDto,
      position: userRoadmap.courses.length + 1,
      roadmap: userRoadmap,
    });

    const courseSaved = await this.courseRepository.save(course);

    userRoadmap.courses = [...(userRoadmap.courses || []), courseSaved];

    await this.roadmapRepository.save(userRoadmap);

    return courseSaved;
  }

  async update(
    id: number,
    updateCourseDto: UpdateCourseDto,
    userUid: string,
  ): Promise<Course> {
    const existingUser = await this.userRepository.findOneBy({ id: userUid });
    if (!existingUser)
      throw new NotFoundException(`No user with uuid ${userUid}`);

    const userRoadmap = await this.roadmapsService.findOneByUser(
      existingUser.id,
    );
    const course = await this.courseRepository.findOneByOrFail({ id });

    const allCourses = await this.courseRepository.find({
      where: { roadmap: { id: userRoadmap.id } },
      order: { position: 'ASC' },
    });

    if (
      updateCourseDto.position &&
      updateCourseDto.position !== course.position &&
      updateCourseDto.position > 0 &&
      updateCourseDto.position <= allCourses.length
    ) {
      const oldPosition = course.position;
      const newPosition = updateCourseDto.position;

      const reorderedCourses = allCourses.map((c) => {
        if (c.id === course.id) return c;

        if (oldPosition < newPosition) {
          if (c.position > oldPosition && c.position <= newPosition) {
            c.position -= 1;
          }
        } else {
          if (c.position < oldPosition && c.position >= newPosition) {
            c.position += 1;
          }
        }
        return c;
      });

      course.position = newPosition;
      await this.courseRepository.save(reorderedCourses);
    }

    if (
      updateCourseDto.state === RoadmapState.COMPLETED &&
      course.state !== RoadmapState.COMPLETED
    ) {
      const oldPosition = course.position;

      const coursesToShift = allCourses
        .filter((c) => c.position > oldPosition)
        .map((c) => {
          c.position -= 1;
          return c;
        });

      course.position = allCourses.length;
      await this.courseRepository.save(coursesToShift);
    }

    const updatedCourse = this.courseRepository.merge(course, updateCourseDto);
    const savedCourse = await this.courseRepository.save(updatedCourse);

    return savedCourse;
  }

  async remove(id: number, userUid: string) {
    const existingUser = await this.userRepository.findOneBy({ id: userUid });

    if (!existingUser)
      throw new NotFoundException(
        `No user with uuid ${userUid}, cannot delete a course`,
      );

    const userRoadmap = await this.roadmapsService.findOneByUser(
      existingUser.id,
    );

    const courseToDelete = await this.courseRepository.findOneByOrFail({ id });

    const roadmapCourses = await this.courseRepository.find({
      where: { roadmap: { id: userRoadmap.id } },
      order: { position: 'ASC' },
    });

    const coursesToUpdate = roadmapCourses
      .filter((course) => course.position > courseToDelete.position)
      .map((course) => {
        course.position -= 1;
        return course;
      });

    await this.courseRepository.delete(id);

    await this.courseRepository.save(coursesToUpdate);
    return { sucess: true };
  }
}
