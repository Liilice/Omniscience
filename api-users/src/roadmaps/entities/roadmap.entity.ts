import { Course } from 'src/courses/entities/course.entity';
import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { User } from 'src/users/entities/user.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Roadmap {
  @PrimaryGeneratedColumn()
  id: string;

  @OneToOne(()=> User, user=>user.roadmap)
  user: User;

  @OneToMany(() => Course, course => course.roadmap, { cascade: true })
  courses: Course[];
}
