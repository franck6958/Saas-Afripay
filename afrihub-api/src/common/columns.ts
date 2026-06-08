import { ValueTransformer } from 'typeorm';

/**
 * Stocke une Date sous forme de chaîne ISO-8601 dans une colonne varchar.
 * Garantit la portabilité SQLite ⇄ PostgreSQL (pas de type `datetime`/`timestamp`
 * divergent) tout en exposant un objet `Date` côté application.
 */
export const isoDateTransformer: ValueTransformer = {
  to: (value?: Date | null): string | null =>
    value ? new Date(value).toISOString() : null,
  from: (value?: string | null): Date | null =>
    value ? new Date(value) : null,
};
