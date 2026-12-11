import Realm from 'realm';
import dayjs from 'dayjs';

import { PassiveIncomeModel } from '../models/PassiveIncomeModel';
import { IncomeModel } from '../models/IncomeModel';
import { PASSIVE_INCOME_CATEGORIES } from '../utils/finance';
import { passiveIncomeRef } from '../utils/journal';

const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  PASSIVE_INCOME_CATEGORIES.map(c => [c.value, c.label]),
);

function currentPeriod(frequency: string, now = dayjs()) {
  if (frequency === 'daily') {
    const anchor = now.startOf('day');
    return { key: anchor.format('YYYY-MM-DD'), date: anchor.format('YYYY-MM-DD') };
  }
  if (frequency === 'weekly') {
    const anchor = now.startOf('week');
    return { key: anchor.format('YYYY-MM-DD'), date: anchor.format('YYYY-MM-DD') };
  }
  if (frequency === 'yearly') {
    const anchor = now.startOf('year');
    return { key: anchor.format('YYYY'), date: anchor.format('YYYY-MM-DD') };
  }
  const anchor = now.startOf('month');
  return { key: anchor.format('YYYY-MM'), date: anchor.format('YYYY-MM-DD') };
}

function findPeriodIncome(realm: Realm, p: PassiveIncomeModel, periodKey: string, date: string) {
  const ref = passiveIncomeRef(p._id.toHexString(), periodKey);
  const byRef = realm.objects(IncomeModel).filtered('ref == $0', ref)[0];
  if (byRef) return byRef;
  // Baris lama dari scheduler tanpa ref: tautkan biar tidak dobel.
  const category = CATEGORY_LABEL[p.category] ?? p.category;
  const orphans = realm.objects(IncomeModel).filtered(
    'type == "passive" AND ref == "" AND date == $0 AND amount == $1',
    date,
    p.amount,
  );
  for (const i of orphans) {
    if (i.category === category || i.note.includes(p.category) || (p.note && i.note.includes(p.note))) {
      return i;
    }
  }
  return undefined;
}

function upsertPeriodIncome(realm: Realm, p: PassiveIncomeModel, periodKey: string, date: string) {
  if (!p.accountId) return;
  const ref = passiveIncomeRef(p._id.toHexString(), periodKey);
  const category = CATEGORY_LABEL[p.category] ?? p.category;
  const note = p.note
    ? `Pemasukan rutin: ${p.note}`
    : `Pemasukan rutin: ${category}`;
  const existing = findPeriodIncome(realm, p, periodKey, date);
  if (existing) {
    existing.amount = p.amount;
    existing.allocationCash = p.amount;
    existing.allocationDebt = 0;
    existing.allocationSavings = 0;
    existing.category = category;
    existing.note = note;
    existing.accountId = p.accountId;
    existing.date = date;
    existing.type = 'passive';
    existing.ref = ref;
  } else {
    realm.create(IncomeModel, {
      _id: new Realm.BSON.ObjectId(),
      category,
      amount: p.amount,
      allocationCash: p.amount,
      allocationDebt: 0,
      allocationSavings: 0,
      allocationDebtId: '',
      allocationSavingId: '',
      date,
      note,
      type: 'passive',
      accountId: p.accountId,
      ref,
      createdAt: new Date(),
    });
  }
  p.lastGeneratedPeriod = periodKey;
}

/** Setelah simpan aturan: tulis uang masuk periode ini ke kantong yang dipilih. */
export function applyPassiveIncomeRule(realm: Realm, p: PassiveIncomeModel): void {
  if (!p.recurring || !p.accountId) return;
  const { key, date } = currentPeriod(p.frequency);
  upsertPeriodIncome(realm, p, key, date);
}

/**
 * Auto-generates an Income into the rule's kantong for every recurring
 * PassiveIncome whose current period hasn't been generated yet:
 * harian hari ini, mingguan Senin (locale id), bulanan tgl 1, tahunan 1 Jan.
 * Skip aturan tanpa kantong. Must run inside realm.write().
 */
export function runPassiveIncomeSchedule(realm: Realm): void {
  const entries = realm.objects(PassiveIncomeModel).filtered('recurring == true AND accountId != ""');

  for (const p of entries) {
    const { key, date } = currentPeriod(p.frequency);
    if (p.lastGeneratedPeriod === key) continue;
    upsertPeriodIncome(realm, p, key, date);
  }
}
