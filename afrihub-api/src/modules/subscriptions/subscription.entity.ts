import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { SubscriptionStatus } from '../../common/enums';
import { isoDateTransformer } from '../../common/columns';

/** Réabonnements et renouvellements suivis (cahier §8). */
@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  userId: string;

  @Column()
  serviceId: string;

  @Column({ nullable: true })
  servicePlanId?: string;

  @Column({ nullable: true })
  resellerClientId?: string;

  @Column()
  label: string;

  @Column({ type: 'varchar', default: SubscriptionStatus.ACTIVE })
  status: SubscriptionStatus;

  @Column({ type: 'varchar', transformer: isoDateTransformer })
  currentPeriodEnd: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
