import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { GroupAccess } from './group-access.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false, unique: true })
  username: string;

  @Column({ length: 100, nullable: true, unique: false })
  name: string;

  @Column({ length: 100, nullable: true, unique: false })
  last_name: string;

  @Column({ length: 256, nullable: false, unique: true })
  email: string;

  @Column({ length: 255, nullable: false })
  password_hash: string;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn()
  create_at: Date;

  @OneToMany(() => GroupAccess, groupAccess => groupAccess.user)
  groupAccess: GroupAccess[];
}