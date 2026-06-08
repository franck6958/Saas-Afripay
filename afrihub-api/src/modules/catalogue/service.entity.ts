import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ServicePlan } from './service-plan.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column()
  slug: string;

  @Column()
  name: string;

  /** ex. canal, streaming-video, streaming-music, voucher */
  @Column({ default: 'streaming-video' })
  category: string;

  /**
   * Garde-fou conformité (EF-026) : un service n'est éligible aux abonnements
   * groupés que si son partage hors foyer est autorisé par ses CGU.
   */
  @Column({ default: false })
  sharingAllowed: boolean;

  @Column({ default: true })
  active: boolean;

  @OneToMany(() => ServicePlan, (plan) => plan.service)
  plans: ServicePlan[];
}
