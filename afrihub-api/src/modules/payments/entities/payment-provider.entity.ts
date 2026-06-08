import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { ProviderCode } from '../../../common/enums';

/** Configuration d'un adaptateur d'agrégateur (EF-030/037). */
@Entity('payment_providers')
export class PaymentProvider {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar' })
  code: ProviderCode;

  @Column()
  label: string;

  @Column({ default: true })
  active: boolean;

  /** Ordre de bascule (failover) : plus petit = prioritaire. */
  @Column({ type: 'int', default: 1 })
  priority: number;

  @Column({ default: true })
  supportsOrange: boolean;

  @Column({ default: true })
  supportsMtn: boolean;

  @Column({ type: 'simple-json', nullable: true })
  config?: Record<string, unknown>;
}
