/** Rôles RBAC — un compte peut cumuler USER + RESELLER (cf. cahier §3). */
export enum Role {
  USER = 'user',
  RESELLER = 'reseller',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
}

/** Machine à états d'une transaction (cahier §9.1) — pas d'état implicite. */
export enum TxStatus {
  CREATED = 'created',
  PENDING = 'pending',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

/** Opérateurs Mobile Money supportés au MVP. */
export enum MoMoOperator {
  ORANGE = 'orange_money',
  MTN = 'mtn_momo',
}

/** Agrégateurs de paiement (adaptateurs derrière PaymentProvider). */
export enum ProviderCode {
  CAMPAY = 'campay',
  CINETPAY = 'cinetpay',
  MONETBIL = 'monetbil',
}

/** Sens d'une écriture comptable (ledger double-entrée). */
export enum LedgerDirection {
  DEBIT = 'debit',
  CREDIT = 'credit',
}

/** Comptes du grand livre (plan comptable simplifié). */
export enum LedgerAccount {
  CUSTOMER_CLEARING = 'customer_clearing', // encaissement client (via agrégateur)
  AGGREGATOR_FEE = 'aggregator_fee', // frais agrégateur (charge)
  PLATFORM_REVENUE = 'platform_revenue', // commission plateforme (produit)
  SERVICE_PAYABLE = 'service_payable', // dû au service (Canal+, etc.)
  REFERRAL_LIABILITY = 'referral_liability', // avoirs de parrainage dus
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  DUE = 'due',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

export enum NotificationChannel {
  SMS = 'sms',
  WHATSAPP = 'whatsapp',
  PUSH = 'push',
}

export enum NotificationStatus {
  QUEUED = 'queued',
  SENT = 'sent',
  FAILED = 'failed',
}

export enum TxKind {
  CANAL_RENEWAL = 'canal_renewal',
  GROUP_SHARE = 'group_share',
  VOUCHER = 'voucher',
}
