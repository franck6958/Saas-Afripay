import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { GroupMember } from './group-member.entity';

/** Abonnement groupé (EF-021) — uniquement sur services « partage autorisé ». */
@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  serviceId: string;

  @Column()
  name: string;

  @Column()
  adminId: string; // admin de groupe

  @Column({ type: 'int' })
  slots: number;

  @Column({ type: 'int' })
  pricePerSlotXaf: number;

  @Column({ default: 'open' })
  status: 'open' | 'full' | 'closed';

  @OneToMany(() => GroupMember, (m) => m.group)
  members: GroupMember[];

  @CreateDateColumn()
  createdAt: Date;
}
