import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { JwtService } from '@nestjs/jwt';
import { ResetPasswordDto } from './dto/resetPassword.dto';
import { Neos4jService } from 'src/neos4j/neos4j.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Roadmap)
    private roadmapRepository: Repository<Roadmap>,
    private jwtService: JwtService,
  ) {}

  private async hashPassword(password: string): Promise<string> {
    const saltOrRounds = 10;
    return await bcrypt.hash(password, saltOrRounds);
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async findOne(id: string): Promise<User | null> {
    return await this.userRepository.findOneByOrFail({ id });
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOneByOrFail({ email });
  }

  async create(
    createUserDto: CreateUserDto,
  ): Promise<Omit<User, 'password'> | any> {
    const existingUser = await this.userRepository.findOneBy({
      email: createUserDto.email.toLowerCase(),
    });

    if (existingUser) {
      throw new ConflictException('The email already exists');
    }

    const user = this.userRepository.create({
      ...createUserDto,
      email: createUserDto.email.toLowerCase(),
      password: await this.hashPassword(createUserDto.password),
    });

    const savedUser = await this.userRepository.save(user);

    const roadmap = this.roadmapRepository.create({
      user: savedUser,
      courses: [],
    });
    await this.roadmapRepository.save(roadmap);

    const { password, ...userData } = savedUser;

    const payload = { sub: userData.id, email: userData.email };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: '15m',
    });
    const refreshToken = {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    };
    return { accessToken, refreshToken };
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<Omit<User, 'password'>> {
    const user = await this.userRepository.findOneByOrFail({ id });

    if (updateUserDto.password) {
      updateUserDto.password = await this.hashPassword(updateUserDto.password);
    }

    if (updateUserDto.email) {
      const email = updateUserDto.email.toLowerCase();
      const existingUser = await this.userRepository.findOneBy({ email });
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Email is already in use');
      }
      updateUserDto.email = email;
    }

    if (updateUserDto.score) {
      updateUserDto.score = updateUserDto.score + user.score;
    }

    const updatedUser = this.userRepository.merge(user, updateUserDto);
    const savedUser = await this.userRepository.save(updatedUser);

    const { password, ...userData } = savedUser;
    return userData;
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.userRepository.findOne({
      where: { email: resetPasswordDto.email },
    });

    if (!user) throw new NotFoundException(`Email not found`);

    resetPasswordDto.password = await this.hashPassword(
      resetPasswordDto.password,
    );
    const updatePassword = this.userRepository.merge(user, resetPasswordDto);
    await this.userRepository.save(updatePassword);
    return { succes: true };
  }

  async remove(id: string): Promise<void> {
    const roadmap = await this.roadmapRepository.findOneOrFail({
      where: {
        user: { id },
      },
      relations: ['user', 'courses'],
    });
    await this.roadmapRepository.delete(roadmap.id);
    await this.userRepository.findOneByOrFail({ id });
    await this.userRepository.delete(id);
  }
}
