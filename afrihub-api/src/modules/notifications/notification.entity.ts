import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { NotificationChannel, NotificationStatus } from '../../common/enums';
import { isoDateTransformer } from '../../common/columns';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ nullable: true })
  userId?: string;

  @Column({ type: 'varchar' })
  channel: NotificationChannel;

  @Column()
  to: string;

  @Column()
  template: string;

  @Column()
  body: string;

  @Column({ type: 'varchar', default: NotificationStatus.QUEUED })
  status: NotificationStatus;

  @Column({ nullable: true })
  error?: string;

  @Column({
    type: 'varchar',
    nullable: true,
    transformer: isoDateTransformer,
  })
  sentAt?: Date | null;

  @CreateDateColumn()
  createdAt: Date;
}
