import Realm, { ObjectSchema } from 'realm';

export class PassiveIncomeModel extends Realm.Object<PassiveIncomeModel> {
  _id!: Realm.BSON.ObjectId;
  /** 'dividen' | 'properti' | 'bisnis' | 'royalti' | 'yield' */
  category!: string;
  amount!: number;
  /** 'daily' | 'weekly' | 'monthly' | 'yearly' */
  frequency!: string;
  note!: string;
  /** true = recurring stream, auto-generates Income on schedule. false = one-off realized event. */
  recurring!: boolean;
  /** Last period generated: YYYY-MM-DD daily/weekly, YYYY-MM monthly, YYYY yearly. */
  lastGeneratedPeriod!: string;
  /** AccountModel._id (hex) kantong tujuan. '' = belum dipilih, scheduler skip. */
  accountId!: string;
  createdAt!: Date;

  static schema: ObjectSchema = {
    name: 'PassiveIncome',
    primaryKey: '_id',
    properties: {
      _id: { type: 'objectId', default: () => new Realm.BSON.ObjectId() },
      category: 'string',
      amount: 'double',
      frequency: { type: 'string', default: 'monthly' },
      note: { type: 'string', default: '' },
      recurring: { type: 'bool', default: true },
      lastGeneratedPeriod: { type: 'string', default: '' },
      accountId: { type: 'string', default: '' },
      createdAt: { type: 'date', default: () => new Date() },
    },
  };
}
