import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity()
@Unique(['messageId', 'userId'])
export class MessageRead {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  messageId!: number;

  @Column()
  userId!: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  readAt!: Date;
}