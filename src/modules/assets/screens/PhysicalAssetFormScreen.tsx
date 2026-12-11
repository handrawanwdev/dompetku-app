import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRealm } from '@realm/react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Realm from 'realm';

import { COLORS, FONTS, SPACING, RADIUS } from '../../../theme';
import { KeyboardForm, useKeyboardFormScroll } from '../../../components/common/KeyboardForm';
import { Card } from '../../../components/common/Card';
import { Button } from '../../../components/common/Button';
import { BackButton } from '../../../components/common/BackButton';
import { DateInput } from '../../../components/common/DateInput';
import { CurrencyInput } from '../../../components/common/CurrencyInput';

import { PhysicalAssetModel } from '../../../models/PhysicalAssetModel';
import { today } from '../../../utils/date';
import { formatCurrency } from '../../../utils/currency';
import { ExpenseModel } from '../../../models/ExpenseModel';
import { syncPurchaseExpense, deleteLinkedTransactions, linkedAssetAccountId, mainAccountId } from '../../../services/AllocationService';
import { AccountPicker } from '../../finance/components/AccountPicker';
import { useAccounts } from '../../finance/useAccounts';
import { afterDataCommit } from '../../../utils/afterDataCommit';
import { AssetsStackParamList } from './PhysicalAssetListScreen';

const CATEGORIES = [
  { value: 'laptop', label: 'Laptop', emoji: '💻' },
  { value: 'phone', label: 'HP', emoji: '📱' },
  { value: 'vehicle', label: 'Kendaraan', emoji: '🚗' },
  { value: 'house', label: 'Rumah', emoji: '🏠' },
  { value: 'electronics', label: 'Elektronik', emoji: '🔌' },
  { value: 'furniture', label: 'Furnitur', emoji: '🛋️' },
  { value: 'other', label: 'Lainnya', emoji: '📦' },
];

type NavProp = NativeStackNavigationProp<AssetsStackParamList, 'PhysicalAssetForm'>;
type RoutePropT = RouteProp<AssetsStackParamList, 'PhysicalAssetForm'>;

interface Props { navigation: NavProp; route: RoutePropT; }

export function PhysicalAssetFormScreen({ navigation, route }: Props) {
  const realm = useRealm();
  const editId = route.params?.id;

  const existing = editId
    ? realm.objectForPrimaryKey(PhysicalAssetModel, new Realm.BSON.ObjectId(editId))
    : null;

  const [category, setCategory] = useState(existing?.category ?? 'laptop');
  const [name, setName] = useState(existing?.name ?? '');
  const [purchasePrice, setPurchasePrice] = useState(existing?.purchasePrice?.toString() ?? '');
  const [purchaseDate, setPurchaseDate] = useState(existing?.purchaseDate ?? today());
  const [usefulLife, setUsefulLife] = useState(existing?.usefulLife?.toString() ?? '5');
  const [residualValue, setResidualValue] = useState(existing?.residualValue?.toString() ?? '0');
  const [note, setNote] = useState(existing?.note ?? '');

  const ref = existing ? `asset:${existing._id.toHexString()}` : '';
  const linkedExpense = existing
    ? realm.objects(ExpenseModel).filtered('assetRef == $0', ref)[0]
    : undefined;
  const { byId } = useAccounts();
  const [accountId, setAccountId] = useState(
    () => (existing ? linkedAssetAccountId(realm, ref) : '') || mainAccountId(realm),
  );
  const savingRef = useRef(false);


  const handleSave = () => {
    if (savingRef.current) return;
    if (!name.trim()) { Alert.alert('Nama belum diisi', 'Kasih nama dulu, misalnya Motor Beat atau MacBook.'); return; }
    const pp = parseFloat(purchasePrice.replace(/[^0-9.]/g, ''));
    const ul = parseInt(usefulLife);
    const rv = parseFloat(residualValue.replace(/[^0-9.]/g, '') || '0');
    if (!pp) { Alert.alert('Harga beli belum diisi', 'Isi harga waktu kamu membelinya.'); return; }
    if (!ul || ul < 1) { Alert.alert('Masa pakai belum pas', 'Isi minimal 1 tahun.'); return; }
    if (!accountId) { Alert.alert('Kantong belum dipilih', 'Pilih kantong yang membayar pembelian ini.'); return; }

    const pocket = byId(accountId);
    const credit = linkedExpense && linkedExpense.accountId === accountId ? linkedExpense.amount : 0;
    if (!pocket) { Alert.alert('Kantong tidak ada', 'Pilih kantong lain atau tambah kantong dulu.'); return; }
    if (pp > pocket.balance + credit) {
      Alert.alert('Saldo kantong tidak cukup', `Saldo ${formatCurrency(pocket.balance)} di kantong ini.`);
      return;
    }

    savingRef.current = true;
    realm.write(() => {
      const purchase = { amount: pp, date: purchaseDate, category: 'Aset', note: `Beli ${name.trim()}`, accountId };
      if (existing) {
        syncPurchaseExpense(realm, `asset:${existing._id.toHexString()}`, purchase);
        existing.category = category;
        existing.name = name;
        existing.purchasePrice = pp;
        existing.purchaseDate = purchaseDate;
        existing.usefulLife = ul;
        existing.residualValue = rv;
        existing.note = note;
      } else {
        const created = realm.create(PhysicalAssetModel, { category, name, purchasePrice: pp, purchaseDate, usefulLife: ul, residualValue: rv, note });
        syncPurchaseExpense(realm, `asset:${created._id.toHexString()}`, purchase);
      }
    });

    afterDataCommit(() => navigation.goBack());
  };

  const handleDelete = () => {
    if (!existing) return;
    Alert.alert('Hapus aset', `Hapus "${existing.name}"? Catatan uang keluar pembelian${existing.sold ? ' dan pemasukan hasil jualnya' : 'nya'} ikut dihapus.`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          realm.write(() => {
            deleteLinkedTransactions(realm, `asset:${existing._id.toHexString()}`);
            realm.delete(existing);
          });
          afterDataCommit(() => navigation.goBack());
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardForm contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} color={COLORS.text} />
        </View>

        {/* Category */}
        <Text style={styles.label}>Kategori</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map(c => (
            <TouchableOpacity
              key={c.value}
              style={[styles.catChip, category === c.value && styles.catChipActive]}
              onPress={() => setCategory(c.value)}
            >
              <Text style={{ fontSize: 24 }}>{c.emoji}</Text>
              <Text style={[styles.catLabel, category === c.value && styles.catLabelActive]}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Card padding={SPACING.lg} style={{ marginTop: SPACING.md }}>
          <Field label="Nama aset" value={name} onChange={setName} placeholder="Contoh: MacBook Pro M3" />
          <CurrencyInput label="Harga beli" value={purchasePrice} onChangeText={setPurchasePrice} />
          <DateInput label="Tanggal beli" value={purchaseDate} onChange={setPurchaseDate} />
          <Field label="Perkiraan dipakai berapa tahun" value={usefulLife} onChange={setUsefulLife} keyboardType="numeric" placeholder="5" />
          <CurrencyInput label="Perkiraan nilai jual nanti" value={residualValue} onChangeText={setResidualValue} />
          <Field label="Catatan (opsional)" value={note} onChange={setNote} placeholder="Contoh: beli bekas, garansi sampai 2027" multiline />
        </Card>

        <AccountPicker label="Dibayar dari" value={accountId} onChange={setAccountId} />
        <Text style={styles.hint}>Wajib. Uang belinya dipotong dari kantong ini.</Text>

        <Button title={editId ? 'Simpan perubahan' : 'Simpan'} onPress={handleSave} fullWidth style={{ marginTop: SPACING.xl }} />
        {editId && <Button title="Hapus aset" onPress={handleDelete} variant="danger" fullWidth style={{ marginTop: SPACING.sm }} />}
      </KeyboardForm>
    </SafeAreaView>
  );
}

function Field({ label, value, onChange, placeholder, keyboardType, multiline }: any) {
  const inputRef = useRef<TextInput>(null);
  const scrollToNode = useKeyboardFormScroll();
  return (
    <View style={{ marginBottom: SPACING.md }}>
      <Text style={fs.label}>{label}</Text>
      <TextInput
        ref={inputRef}
        style={[fs.input, multiline && { height: 80, textAlignVertical: 'top' }]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        keyboardType={keyboardType ?? 'default'}
        multiline={multiline}
        onFocus={() => scrollToNode(inputRef.current)}
      />
    </View>
  );
}

const fs = StyleSheet.create({
  label: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: 4, fontWeight: '500' },
  input: { backgroundColor: COLORS.background, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md, color: COLORS.text, fontSize: FONTS.md },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xl, marginLeft: -SPACING.sm },
  label: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm, fontWeight: '500' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  catChip: { alignItems: 'center', paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg, backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, width: '30%' },
  catChipActive: { borderColor: COLORS.asset, backgroundColor: COLORS.asset + '22' },
  catLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary, fontWeight: '500', marginTop: 4, textAlign: 'center' },
  catLabelActive: { color: COLORS.asset, fontWeight: '700' },
  hint: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: -SPACING.sm, marginBottom: SPACING.md },
});
