import { DurableObject } from 'cloudflare:workers';

/**
 * Strongly consistent short-lived store for phone-approval pairing state.
 * Workers KV is eventually consistent, so an approval written from the phone
 * could be invisible to the laptop for a minute or more. A single Durable
 * Object instance serializes every read and write instead.
 */
type Row = { value: unknown; expiresAt: number };
const CLEANUP_MS = 15 * 60 * 1000;

export class PairStore extends DurableObject {
  async get(key: string): Promise<unknown | null> {
    const row = await this.ctx.storage.get<Row>(key);
    if (!row) return null;
    if (row.expiresAt <= Date.now()) {
      await this.ctx.storage.delete(key);
      return null;
    }
    return row.value;
  }

  async put(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    await this.ctx.storage.put(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 } satisfies Row);
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now() + CLEANUP_MS);
    }
  }

  /** Atomic put-if-absent. Returns false when a live value already exists. */
  async create(key: string, value: unknown, ttlSeconds: number): Promise<boolean> {
    if ((await this.get(key)) !== null) return false;
    await this.put(key, value, ttlSeconds);
    return true;
  }

  async delete(key: string): Promise<void> {
    await this.ctx.storage.delete(key);
  }

  /** Per-key failure counter. Returns false once the limit is reached. */
  async attempt(key: string, limit: number, ttlSeconds: number, valid: boolean): Promise<boolean> {
    const count = Number((await this.get(key)) ?? 0);
    if (count >= limit) return false;
    if (!valid) await this.put(key, count + 1, ttlSeconds);
    return true;
  }

  async alarm(): Promise<void> {
    const now = Date.now();
    const rows = await this.ctx.storage.list<Row>();
    let remaining = 0;
    for (const [key, row] of rows) {
      if (row.expiresAt <= now) await this.ctx.storage.delete(key);
      else remaining++;
    }
    if (remaining > 0) await this.ctx.storage.setAlarm(now + CLEANUP_MS);
  }
}
