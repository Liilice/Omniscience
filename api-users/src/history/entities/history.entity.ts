import { User } from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class History {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.histories, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  user: User;

  @Column()
  topicId: string;

  @Column()
  topicTitle: string;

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

  @Column({
    type: 'decimal',
    scale: 2,
    default: 0,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  totalScore: number;

  @CreateDateColumn()
  registrationDate: Date;
}
