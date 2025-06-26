import { Course } from 'src/courses/entities/course.entity';
import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Roadmap {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User, (user) => user.roadmap, {
    onDelete: 'CASCADE',
  })
  user: User;

  @OneToMany(() => Course, (course) => course.roadmap, {
    cascade: true,
    // eager: true,
  })
  courses: Course[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
