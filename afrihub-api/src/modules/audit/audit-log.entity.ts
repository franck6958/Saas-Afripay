import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

/** Journal d'audit de toutes les actions sensibles (EF-065, cahier ENF Traçabilité). */
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ nullable: true })
  actorId?: string;

  @Column()
  action: string;

  @Column({ nullable: true })
  target?: string;

  @Column({ type: 'simple-json', nullable: true })
  meta?: Record<string, unknown>;

  @Column({ nullable: true })
  ip?: string;

  @CreateDateColumn()
  createdAt: Date;
}
