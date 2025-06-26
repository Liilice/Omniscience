import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  courseId: string;

  @Column({ type: 'enum', enum: RoadmapState })
  state: RoadmapState;

  @Column({ default: false })
  saved: boolean;

  @Column()
  position: number;

  @UpdateDateColumn()
  lastUpdated: Date;

  @CreateDateColumn()
  registrationDate: Date;

  @ManyToOne(() => Roadmap, (roadmap) => roadmap.courses, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'roadmapId' })
  roadmap: Roadmap;
}
