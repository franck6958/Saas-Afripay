import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

/**
 * Parrainage (EF-050/053) : commission créditée comme avoir/remise sur la
 * première opération payante du filleul. Non retirable en cash (évite la custody).
 */
@Entity('referrals')
export class Referral {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  referrerId: string;

  @Index({ unique: true })
  @Column()
  refereeId: string;

  @Column({ default: false })
  rewarded: boolean;

  @Column({ type: 'int', default: 0 })
  rewardAmount: number;

  @Column({ nullable: true })
  firstTransactionId?: string;

  @CreateDateColumn()
  createdAt: Date;
}
