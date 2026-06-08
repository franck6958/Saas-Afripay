import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { LedgerAccount, LedgerDirection } from '../../common/enums';

/**
 * Écriture du grand livre (cahier ENF « Données financières ») : comptabilité à
 * double entrée. Tout mouvement d'argent est une paire d'écritures équilibrées
 * (somme des débits = somme des crédits). Aucun champ « solde » modifiable.
 */
@Entity('ledger_entries')
export class LedgerEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  transactionId: string;

  @Column({ type: 'varchar' })
  account: LedgerAccount;

  @Column({ type: 'varchar' })
  direction: LedgerDirection;

  @Column({ type: 'int' })
  amount: number;

  @Column({ default: 'XAF' })
  currency: string;

  @Column({ nullable: true })
  memo?: string;

  @CreateDateColumn()
  createdAt: Date;
}
