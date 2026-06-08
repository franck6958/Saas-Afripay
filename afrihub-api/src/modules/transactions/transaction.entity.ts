import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  MoMoOperator,
  ProviderCode,
  TxKind,
  TxStatus,
} from '../../common/enums';
import { isoDateTransformer } from '../../common/columns';

/**
 * Transaction = état machine (cahier §9.1) : created → pending → succeeded | failed.
 * Ventilation calculée et stockée à l'initiation (§9.4) :
 *   amountTotal = amountService + feeAggregator  (commission prélevée sur la marge)
 */
@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /** Référence métier lisible (AFH-XXXXXX). */
  @Index({ unique: true })
  @Column()
  ref: string;

  /** Clé d'idempotence : aucun double débit (cahier §9.2, EF-033). */
  @Index({ unique: true })
  @Column()
  idempotencyKey: string;

  @Column({ type: 'varchar', default: TxKind.CANAL_RENEWAL })
  kind: TxKind;

  @Index()
  @Column()
  userId: string;

  @Column({ nullable: true })
  resellerClientId?: string;

  @Column({ nullable: true })
  servicePlanId?: string;

  @Column()
  label: string;

  @Column({ type: 'varchar' })
  operator: MoMoOperator;

  @Column({ type: 'varchar' })
  providerCode: ProviderCode;

  /** Référence renvoyée par l'agrégateur (source de vérité). */
  @Column({ nullable: true })
  externalRef?: string;

  @Column()
  payerPhone: string;

  // ── Ventilation (en XAF, entiers) ──
  @Column({ type: 'int' })
  amountService: number;

  @Column({ type: 'int' })
  feeAggregator: number;

  @Column({ type: 'int' })
  commissionPlatform: number;

  @Column({ type: 'int' })
  amountTotal: number;

  @Column({ type: 'varchar', default: TxStatus.CREATED })
  status: TxStatus;

  @Column({ nullable: true })
  failureReason?: string;

  /** Confirmé uniquement par webhook + réconciliation (cahier §9.3). */
  @Column({ default: false })
  reconciled: boolean;

  @Column({
    type: 'varchar',
    nullable: true,
    transformer: isoDateTransformer,
  })
  confirmedAt?: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
