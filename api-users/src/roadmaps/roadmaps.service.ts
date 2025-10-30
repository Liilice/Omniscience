import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateRoadmapDto } from './dto/update-roadmap.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Roadmap } from './entities/roadmap.entity';

@Injectable()
export class RoadmapsService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Roadmap)
    private roadmapRepository: Repository<Roadmap>,
  ) {}

  async findAll(): Promise<Roadmap[]> {
    return await this.roadmapRepository.find({
      relations: ['user', 'courses'],
    });
  }

  async userRoadmap(userId: string, topicID: number): Promise<Roadmap> {
    const roadmap = await this.roadmapRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true, courses: true },
      order: { courses: { position: 'ASC' } },
    });

    if (!roadmap) {
      throw new NotFoundException(`No roadmap for user ${userId}`);
    }

    console.log("roadmap", roadmap)
    return roadmap;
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
}
