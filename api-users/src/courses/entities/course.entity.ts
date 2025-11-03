import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  courseId: string;

  @Column({ type: 'enum', enum: RoadmapState, default: RoadmapState.PENDING })
  state: RoadmapState;

  @Column({ default: 0 })
  percent: number;

  @Column({
    type: 'decimal',
    scale: 2,
    default: 0,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  scoreObtained: number;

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
