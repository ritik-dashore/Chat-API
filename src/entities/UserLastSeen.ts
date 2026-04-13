import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity()
@Unique(['userId', 'chatId'])
export class UserLastSeen {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column()
  chatId!: number;

  @Column()
  messageId!: number;
}