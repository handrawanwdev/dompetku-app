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
import { CurrencyInput } from '../../../components/common/CurrencyInput';
import { AccountPicker } from '../../finance/components/AccountPicker';
import { PassiveIncomeModel } from '../../../models/PassiveIncomeModel';
import { PASSIVE_INCOME_CATEGORIES, PASSIVE_INCOME_FREQUENCIES } from '../../../utils/finance';
import { applyPassiveIncomeRule } from '../../../services/PassiveIncomeScheduler';
import { mainAccountId } from '../../../services/AllocationService';
import { afterDataCommit } from '../../../utils/afterDataCommit';
import { PassiveIncomeStackParamList } from './PassiveIncomeListScreen';

type NavProp = NativeStackNavigationProp<PassiveIncomeStackParamList, 'PassiveIncomeForm'>;
type RoutePropT = RouteProp<PassiveIncomeStackParamList, 'PassiveIncomeForm'>;

interface Props { navigation: NavProp; route: RoutePropT; }

function NoteInput({ value, onChangeText }: { value: string; onChangeText: (v: string) => void }) {
  const inputRef = useRef<TextInput>(null);
  const scrollToNode = useKeyboardFormScroll();
  return (
    <TextInput
      ref={inputRef}
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder="Contoh: dividen saham BBCA"
      placeholderTextColor={COLORS.textMuted}
      onFocus={() => scrollToNode(inputRef.current)}
    />
  );
}

export function PassiveIncomeFormScreen({ navigation, route }: Props) {
  const realm = useRealm();
  const editId = route.params?.id;

  const existing = editId
    ? realm.objectForPrimaryKey(PassiveIncomeModel, new Realm.BSON.ObjectId(editId))
    : null;

  const [category, setCategory] = useState(existing?.category ?? PASSIVE_INCOME_CATEGORIES[0].value);
  const [amount, setAmount] = useState(existing?.amount?.toString() ?? '');
  const [frequency, setFrequency] = useState(existing?.frequency ?? 'monthly');
  const [note, setNote] = useState(existing?.note ?? '');
  const [accountId, setAccountId] = useState(existing?.accountId || mainAccountId(realm));

  const handleSave = () => {
    const amountValue = parseFloat(amount.replace(/[^0-9.]/g, ''));
    if (!amountValue) { Alert.alert('Nominal belum diisi', 'Isi berapa yang biasa kamu terima.'); return; }
    if (!accountId) {
      Alert.alert('Kantong belum dipilih', 'Pilih kantong yang menerima pemasukan rutin ini.');
      return;
    }

    realm.write(() => {
      if (existing) {
        existing.category = category;
        existing.amount = amountValue;
        existing.frequency = frequency;
        existing.note = note;
        existing.accountId = accountId;
        applyPassiveIncomeRule(realm, existing);
      } else {
        const created = realm.create(PassiveIncomeModel, {
          category,
          amount: amountValue,
          frequency,
          note,
          accountId,
          recurring: true,
        });
        applyPassiveIncomeRule(realm, created);
      }
    });
    afterDataCommit(() => navigation.goBack());
  };

  const handleDelete = () => {
    if (!existing) return;
    Alert.alert(
      'Hapus pemasukan rutin',
      'Aturan berhenti. Uang yang sudah masuk kantong tetap tercatat — hapus dari Uang masuk kalau mau dibatalkan.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            realm.write(() => realm.delete(existing));
            afterDataCommit(() => navigation.goBack());
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardForm contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <BackButton onPress={() => navigation.goBack()} color={COLORS.text} />
          </View>

          <Text style={styles.label}>Kategori</Text>
          <View style={styles.chipRow}>
            {PASSIVE_INCOME_CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.value}
                style={[styles.chip, category === c.value && styles.chipActive]}
                onPress={() => setCategory(c.value)}
              >
                <Text style={styles.chipEmoji}>{c.emoji}</Text>
                <Text style={[styles.chipText, category === c.value && styles.chipTextActive]}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Card padding={SPACING.lg} style={{ marginTop: SPACING.md }}>
            <CurrencyInput label="Nominal" value={amount} onChangeText={setAmount} placeholder="2.000.000" />

            <Text style={styles.fieldLabel}>Frekuensi</Text>
            <View style={styles.chipRow}>
              {PASSIVE_INCOME_FREQUENCIES.map((f) => (
                <TouchableOpacity
                  key={f.value}
                  style={[styles.freqChip, frequency === f.value && styles.chipActive]}
                  onPress={() => setFrequency(f.value)}
                >
                  <Text style={[styles.chipText, frequency === f.value && styles.chipTextActive]}>{f.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Catatan (opsional)</Text>
            <NoteInput value={note} onChangeText={setNote} />

            <AccountPicker label="Masuk ke" value={accountId} onChange={setAccountId} />
            <Text style={styles.hint}>Wajib. Tiap periode, uang masuk tercatat di kantong ini.</Text>
          </Card>

          <Button title={editId ? 'Simpan perubahan' : 'Simpan'} onPress={handleSave} fullWidth style={{ marginTop: SPACING.xl }} />
          {editId && <Button title="Hapus" onPress={handleDelete} variant="danger" fullWidth style={{ marginTop: SPACING.sm }} />}
      </KeyboardForm>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xl, marginLeft: -SPACING.sm },
  label: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm, fontWeight: '500' },
  fieldLabel: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm, marginTop: SPACING.xs, fontWeight: '500' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: SPACING.sm, paddingHorizontal: SPACING.md, borderRadius: RADIUS.round, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface },
  freqChip: { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.lg, borderRadius: RADIUS.round, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface },
  chipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '18' },
  chipEmoji: { fontSize: 16 },
  chipText: { fontSize: FONTS.sm, color: COLORS.textSecondary, fontWeight: '600' },
  chipTextActive: { color: COLORS.primary },
  input: { backgroundColor: COLORS.background, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md, color: COLORS.text, fontSize: FONTS.md, marginBottom: SPACING.md },
  hint: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: -SPACING.sm, marginBottom: SPACING.sm },
});
