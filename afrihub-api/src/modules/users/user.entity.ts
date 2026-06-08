import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from '../../common/enums';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Index({ unique: true })
  @Column()
  phone: string;

  @Column({ nullable: true })
  email?: string;

  /** Haché avec argon2. Optionnel : connexion OTP possible sans mot de passe. */
  @Column({ nullable: true })
  passwordHash?: string;

  @Column({ default: 'fr' })
  lang: 'fr' | 'en';

  /** Un compte peut cumuler USER + RESELLER (cahier §3). */
  @Column({ type: 'simple-json', default: '[]' })
  roles: Role[];

  /** KYC léger au MVP : téléphone vérifié par OTP (EF-006). */
  @Column({ default: false })
  phoneVerified: boolean;

  @Column({ default: false })
  kycVerified: boolean;

  @Index({ unique: true })
  @Column()
  referralCode: string;

  /** Parrain (id de l'utilisateur référent), si inscrit via un code. */
  @Column({ nullable: true })
  referredById?: string;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
