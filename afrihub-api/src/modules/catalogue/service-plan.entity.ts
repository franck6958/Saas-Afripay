import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Service } from './service.entity';

@Entity('service_plans')
export class ServicePlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  serviceId: string;

  @ManyToOne(() => Service, (s) => s.plans, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'serviceId' })
  service: Service;

  @Column()
  name: string;

  @Column()
  nameEn: string;

  /** Prix en FCFA (XAF, sans décimales). */
  @Column({ type: 'int' })
  priceXaf: number;

  @Column({ type: 'int', nullable: true })
  channels?: number;

  @Column({ default: false })
  popular: boolean;

  @Column({ default: true })
  active: boolean;
}
