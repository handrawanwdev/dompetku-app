import Realm from 'realm';
import dayjs from 'dayjs';

import { IncomeModel } from '../models/IncomeModel';
import { ExpenseModel } from '../models/ExpenseModel';
import { DebtModel } from '../models/DebtModel';
import { ReminderModel } from '../models/ReminderModel';
import { getSettings } from '../storage/mmkv';
import { buildDebtInfos } from '../utils/debt';
import { billLeadDays, buildReminderInfos, periodOf } from '../utils/reminder';
import type { AppSettings, NotifSettingKey } from '../types';
import {
  cancelByPrefix,
  refreshBillReminders,
  refreshBirthdayReminders,
  refreshDailyReminders,
  refreshDebtReminders,
  type BillReminderInput,
  type DebtReminderInput,
} from './NotificationService';

export function isNotifOn(settings: Partial<AppSettings>, key: NotifSettingKey) {
  return settings[key] !== false;
}

interface Snapshot {
  settings: Partial<AppSettings>;
  recordedToday: boolean;
  debts: DebtReminderInput[];
  bills: BillReminderInput[];
}

/** Baca semua yang dibutuhkan secara sinkron, sebelum ada await (objek Realm bisa berubah). */
function snapshot(realm: Realm): Snapshot {
  const today = dayjs().format('YYYY-MM-DD');
  const debts = buildDebtInfos(
    realm.objects(DebtModel),
    realm.objects(ExpenseModel).filtered('debtId != ""'),
  )
    .filter((d) => !d.lunas)
    .map((d) => ({
      id: d.id,
      name: d.debt.name,
      monthlyInstallment: d.debt.monthlyInstallment,
      dueDate: d.debt.dueDate,
      startDate: d.debt.startDate,
      paidThisMonth: d.paidThisMonth,
    }));
  // Dua jatuh tempo ke depan per tagihan (yang terdekat + periode sesudahnya), supaya
  // pengingat periode berikutnya tetap ada walau app tidak dibuka.
  const bills = buildReminderInfos(realm.objects(ReminderModel)).flatMap((i) => {
    const base = { id: i.id, title: i.reminder.title, amount: i.reminder.amount, leadDays: billLeadDays(i.repeat) };
    const out: BillReminderInput[] = [];
    const push = (due: dayjs.Dayjs, period: string) => {
      out.push({ ...base, due: due.format('YYYY-MM-DD'), period });
    };
    if (i.due) push(i.due, i.duePeriod);
    if (i.due && i.followingDue) push(i.followingDue, i.followingPeriod);
    // Harian: 7 hari ke depan supaya notif tetap ada walau app jarang dibuka.
    if (i.repeat === 'daily' && i.due) {
      const from = (i.followingDue ?? i.due).add(1, 'day');
      for (let n = 0; n < 5; n++) {
        const d = from.add(n, 'day');
        push(d, periodOf('daily', d));
      }
    }
    return out;
  });

  return {
    settings: (getSettings() ?? {}) as Partial<AppSettings>,
    recordedToday:
      realm.objects(IncomeModel).filtered('date == $0', today).length > 0 ||
      realm.objects(ExpenseModel).filtered('date == $0', today).length > 0,
    debts,
    bills,
  };
}

async function apply(s: Snapshot) {
  const on = (key: NotifSettingKey) => isNotifOn(s.settings, key);
  // Urutan = prioritas kalau batas notif terjadwal (iOS: 64) tercapai.
  await (on('notifDebt') ? refreshDebtReminders(s.debts) : cancelByPrefix('debt-'));
  await (on('notifBills') ? refreshBillReminders(s.bills) : cancelByPrefix('bill-'));
  // Ulang tahun wajib, tidak ikut pengaturan.
  await refreshBirthdayReminders(s.settings.birthday, s.settings.displayName);
  await (on('notifDaily') ? refreshDailyReminders(s.recordedToday) : cancelByPrefix('daily-'));
}

let pending: Realm | null = null;
let running: Promise<void> | null = null;

async function loop() {
  while (pending) {
    const realm = pending;
    pending = null;
    if (realm.isClosed) continue;
    try {
      await apply(snapshot(realm));
    } catch (error) {
      console.warn('refreshAllReminders failed', error);
    }
  }
}

/**
 * Satu pintu untuk menjadwalkan ulang semua notifikasi (utang, tagihan, ulang
 * tahun, belum catat). Dipanggil saat data berubah, saat app dibuka, dan dari
 * background task. Panggilan beruntun digabung dan dijalankan berurutan supaya
 * cancel/schedule tidak saling tumpang tindih.
 */
export function refreshAllReminders(realm: Realm): Promise<void> {
  pending = realm;
  if (!running) {
    running = loop().finally(() => {
      running = null;
      // Masuk tepat setelah loop selesai memeriksa antrean.
      if (pending) void refreshAllReminders(pending);
    });
  }
  return running;
}
