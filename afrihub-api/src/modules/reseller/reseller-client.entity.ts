import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MoMoOperator, SubscriptionStatus } from '../../common/enums';
import { isoDateTransformer } from '../../common/columns';

/** Carnet client d'un revendeur (cahier §8, EF-010/012). */
@Entity('reseller_clients')
export class ResellerClient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  ownerId: string; // utilisateur revendeur propriétaire du carnet

  @Column()
  name: string;

  /** Numéro de réabonnement / carte décodeur. */
  @Column()
  decoderNumber: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  planId?: string;

  @Column()
  planLabel: string;

  @Column({ type: 'varchar', default: MoMoOperator.ORANGE })
  operator: MoMoOperator;

  /** Prochaine échéance (date ISO). */
  @Column({ type: 'varchar', transformer: isoDateTransformer })
  renewalAt: Date;

  @Column({ type: 'varchar', default: SubscriptionStatus.ACTIVE })
  status: SubscriptionStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
