import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type CommissionType = 'platform' | 'reseller' | 'referral';

@Entity('commissions')
export class Commission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  transactionId: string;

  @Column({ nullable: true })
  beneficiaryUserId?: string;

  @Column({ type: 'varchar' })
  type: CommissionType;

  @Column({ type: 'int' })
  amount: number;

  @CreateDateColumn()
  createdAt: Date;
}
