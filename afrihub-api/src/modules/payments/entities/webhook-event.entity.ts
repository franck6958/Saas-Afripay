import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProviderCode } from '../../../common/enums';

/** Réception brute des webhooks agrégateur (EF-032, cahier §8). */
@Entity('webhook_events')
export class WebhookEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  providerCode: ProviderCode;

  @Index()
  @Column({ nullable: true })
  externalRef?: string;

  @Column({ type: 'simple-json' })
  rawPayload: Record<string, unknown>;

  @Column({ default: false })
  signatureValid: boolean;

  @Column({ default: false })
  processed: boolean;

  @Column({ nullable: true })
  note?: string;

  @CreateDateColumn()
  receivedAt: Date;
}
