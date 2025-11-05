import { History } from 'src/history/entities/history.entity';
import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToOne(() => Roadmap, (roadmap) => roadmap.user, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  roadmap: Roadmap;

  @OneToMany(() => History, (history) => history.user, {
    cascade: false,
  })
  histories: History[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
