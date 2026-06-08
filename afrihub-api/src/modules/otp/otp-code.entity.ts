import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { isoDateTransformer } from '../../common/columns';

export type OtpPurpose = 'signup' | 'login' | 'reset';

@Entity('otp_codes')
export class OtpCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  phone: string;

  /** Code haché (jamais stocké en clair). */
  @Column()
  codeHash: string;

  @Column({ type: 'varchar' })
  purpose: OtpPurpose;

  @Column({ type: 'varchar', transformer: isoDateTransformer })
  expiresAt: Date;

  @Column({ default: false })
  consumed: boolean;

  @Column({ default: 0 })
  attempts: number;

  @CreateDateColumn()
  createdAt: Date;
}
