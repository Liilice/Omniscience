import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHistoryDto } from './dto/create-history.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import { History } from './entities/history.entity';

@Injectable()
export class HistoryService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(History) private historyRepository: Repository<History>,
  ) {}

  async create(createHistoryDto: CreateHistoryDto, userUid: string) {
    const user = await this.userRepository.findOneByOrFail({ id: userUid });
    if (!user) throw new NotFoundException('No user found');

    const history = this.historyRepository.create({
      ...createHistoryDto,
      user: user,
    });
    return await this.historyRepository.save(history);
  }

  async findAll(): Promise<History[]> {
    return await this.historyRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: string): Promise<History[]> {
    const userHistories = await this.historyRepository.find({
      where: {
        user: { id },
      },
      relations: ['user'],
    });
    return userHistories;
  }

  async remove(id: string) {
    return await this.historyRepository.delete(id)
  }
}