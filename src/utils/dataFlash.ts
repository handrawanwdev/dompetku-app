import { useEffect } from 'react';
import { useRealm } from '@realm/react';
import type Realm from 'realm';

const WINDOW_MS = 5000;

let lastUpsertAt = 0;
const recentIds = new Map<string, number>();

function pruneIds(now: number) {
  for (const [id, exp] of recentIds) {
    if (exp <= now) recentIds.delete(id);
  }
}

/** Tandai tulis tambah/ubah. `ids` = baris baru (hex _id). */
export function markDataUpsert(ids?: string[]) {
  const now = Date.now();
  lastUpsertAt = now;
  pruneIds(now);
  if (!ids) return;
  const exp = now + WINDOW_MS;
  for (const id of ids) {
    if (id) recentIds.set(id, exp);
  }
}

export function hasRecentUpsert() {
  return Date.now() - lastUpsertAt < WINDOW_MS;
}

/** Baris list baru (id hex, atau kunci `i`/`e`/`t` + hex). */
export function isRecentInsert(id: string) {
  if (!id) return false;
  const now = Date.now();
  const hit = (key: string) => {
    const exp = recentIds.get(key);
    if (!exp) return false;
    if (exp <= now) {
      recentIds.delete(key);
      return false;
    }
    return true;
  };
  if (hit(id)) return true;
  if (id.length > 24) return hit(id.slice(1));
  return false;
}

const UPSERT_TYPES = [
  'Income',
  'Expense',
  'Transfer',
  'Account',
  'Debt',
  'Goal',
  'Investment',
  'PhysicalAsset',
  'PassiveIncome',
  'Reminder',
] as const;

function idAt(collection: { [i: number]: unknown }, index: number): string | null {
  try {
    const obj = collection[index] as { _id?: { toHexString?: () => string } } | undefined;
    return obj?._id?.toHexString?.() ?? null;
  } catch {
    return null;
  }
}

function listen(realm: Realm, type: string) {
  const results = realm.objects(type);
  let skipFirst = true;
  const onChange = (
    collection: { [i: number]: unknown },
    changes?: { insertions?: number[]; newModifications?: number[]; modifications?: number[] },
  ) => {
    try {
      if (skipFirst) {
        skipFirst = false;
        return;
      }
      const added = changes?.insertions ?? [];
      const edited = (changes?.newModifications ?? changes?.modifications ?? []).length;
      if (added.length > 0) {
        const ids: string[] = [];
        for (const idx of added) {
          const id = idAt(collection, idx);
          if (id) ids.push(id);
        }
        markDataUpsert(ids);
        return;
      }
      if (edited > 0) markDataUpsert();
    } catch {
      // Listener Realm native: jangan sampai error JS merobohkan app.
    }
  };
  results.addListener(onChange);
  return () => {
    try {
      results.removeListener(onChange);
    } catch {
      // Realm sudah ditutup.
    }
  };
}

/** Pasang di dalam RealmProvider. Dengarkan tambah/ubah, abaikan hapus. */
export function useDataFlashHost() {
  const realm = useRealm();
  useEffect(() => {
    const stop = UPSERT_TYPES.map((t) => listen(realm, t));
    return () => stop.forEach((fn) => fn());
  }, [realm]);
}
