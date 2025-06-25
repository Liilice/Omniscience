import { Roadmap } from 'src/roadmaps/entities/roadmap.entity';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 0 })
  score: number;

  @OneToOne(()=> Roadmap, roadmap =>roadmap.user, { cascade: true })
  @JoinColumn()
  roadmap: Roadmap
}
