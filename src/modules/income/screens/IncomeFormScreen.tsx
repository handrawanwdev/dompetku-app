import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRealm, useQuery } from '@realm/react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Realm from 'realm';

import { COLORS, FONTS, SPACING, RADIUS } from '../../../theme';
import { Text, Button, Input, DateInput, CurrencyInput, BackButton, KeyboardForm } from '../../../components/common';
import { IncomeModel } from '../../../models/IncomeModel';
import { today } from '../../../utils/date';
import { mainAccountId, undoSaleFromIncome } from '../../../services/AllocationService';
import { AccountPicker } from '../../finance/components/AccountPicker';
import type { RootStackParamList } from '../../../navigation/types';
import { afterDataCommit } from '../../../utils/afterDataCommit';
import { isAlive, isSaleIncomeRef } from '../../../utils/journal';

// ─── Types ────────────────────────────────────────────────────────────────────

type NavProp = NativeStackNavigationProp<RootStackParamList, 'IncomeForm'>;
type RouteType = RouteProp<RootStackParamList, 'IncomeForm'>;

// ─── Categories ───────────────────────────────────────────────────────────────

const CATEGORIES = [
  { label: 'Gaji', emoji: '💼' },
  { label: 'Freelance', emoji: '💻' },
  { label: 'Bonus', emoji: '🎁' },
  { label: 'Investasi', emoji: '📈' },
  { label: 'Bisnis', emoji: '🏪' },
  { label: 'Lainnya', emoji: '💰' },
];

// ─── Validation ───────────────────────────────────────────────────────────────

const schema = z.object({
  amount: z
    .string()
    .min(1, 'Nominal wajib diisi')
    .refine((v) => parseFloat(v.replace(/[^0-9.]/g, '')) > 0, 'Nominal harus lebih dari 0'),
  category: z.string().min(1, 'Kategori wajib dipilih'),
  date: z.string().min(1, 'Tanggal wajib diisi'),
  note: z.string().optional(),
  type: z.enum(['active', 'passive']),
});

type FormValues = z.infer<typeof schema>;

// ─── Screen ───────────────────────────────────────────────────────────────────

export function IncomeFormScreen() {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<RouteType>();
  const realm = useRealm();
  const { id } = route.params ?? {};
  const isEdit = Boolean(id);

  const allIncomes = useQuery(IncomeModel);
  const existingIncome = useMemo(() => {
    if (!id) return null;
    return allIncomes.find((i) => isAlive(i) && i._id.toHexString() === id) ?? null;
  }, [allIncomes, id]);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      amount: '',
      category: '',
      date: today(),
      note: '',
      type: 'active',
    },
  });

  // Populate form when editing
  useEffect(() => {
    if (!isAlive(existingIncome)) return;
    setValue('amount', existingIncome.amount.toString());
    setValue('category', existingIncome.category);
    setValue('date', existingIncome.date);
    setValue('note', existingIncome.note);
    setValue('type', existingIncome.type === 'passive' ? 'passive' : 'active');
  }, [existingIncome, setValue]);

  const [accountId, setAccountId] = useState(() => existingIncome?.accountId ?? mainAccountId(realm));

  const savingRef = useRef(false);

  const onSubmit = (data: FormValues) => {
    if (savingRef.current) return;
    const amount = parseFloat(data.amount.replace(/[^0-9.]/g, ''));
    if (!accountId) {
      Alert.alert('Kantong belum dipilih', 'Pilih kantong yang menerima uang masuk ini.');
      return;
    }

    savingRef.current = true;
    realm.write(() => {
      if (isEdit && isAlive(existingIncome)) {
        existingIncome.amount = amount;
        existingIncome.category = data.category;
        existingIncome.date = data.date;
        existingIncome.note = data.note ?? '';
        existingIncome.allocationDebt = 0;
        existingIncome.allocationSavings = 0;
        existingIncome.allocationCash = amount;
        existingIncome.allocationDebtId = '';
        existingIncome.allocationSavingId = '';
        existingIncome.type = data.type;
        existingIncome.accountId = accountId;
      } else {
        realm.create(IncomeModel, {
          _id: new Realm.BSON.ObjectId(),
          amount,
          category: data.category,
          date: data.date,
          note: data.note ?? '',
          allocationDebt: 0,
          allocationSavings: 0,
          allocationCash: amount,
          allocationDebtId: '',
          allocationSavingId: '',
          type: data.type,
          accountId,
          createdAt: new Date(),
        });
      }
    });

    afterDataCommit(() => navigation.goBack());
  };

  const handleDelete = () => {
    const sale = isAlive(existingIncome) && isSaleIncomeRef(existingIncome.ref);
    Alert.alert(
      sale ? 'Hapus hasil jual?' : 'Hapus uang masuk',
      sale
        ? 'Saldo berkurang. Investasi/aset kembali status belum dijual.'
        : 'Saldo kamu akan dihitung ulang tanpa catatan ini.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            if (savingRef.current) return;
            savingRef.current = true;
            const row = existingIncome;
            if (isAlive(row)) {
              const ref = row.ref;
              realm.write(() => {
                if (!row.isValid()) return;
                realm.delete(row);
                if (isSaleIncomeRef(ref)) undoSaleFromIncome(realm, ref);
              });
            }
            afterDataCommit(() => navigation.goBack());
          },
        },
      ],
    );
  };

  const selectedCategory = watch('category');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <KeyboardForm scrollStyle={styles.scroll} contentContainerStyle={styles.scrollContent}>
          {/* Amount */}
          <Controller
            control={control}
            name="amount"
            render={({ field: { onChange, value } }) => (
              <CurrencyInput
                label="Nominal"
                value={value}
                onChangeText={onChange}
                error={errors.amount?.message}
              />
            )}
          />

          <AccountPicker label="Masuk ke" value={accountId} onChange={setAccountId} />
          <Text style={styles.hint}>Wajib. Uang masuk tercatat di kantong ini.</Text>

          {/* Category Chips */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Kategori</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.label;
                return (
                  <TouchableOpacity
                    key={cat.label}
                    onPress={() => setValue('category', cat.label, { shouldValidate: true })}
                    style={[styles.chip, isSelected && styles.chipSelected]}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.chipEmoji}>{cat.emoji}</Text>
                    <Text style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            {errors.category && (
              <Text style={styles.errorText}>{errors.category.message}</Text>
            )}
          </View>

          {/* Type: active vs passive */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Tipe</Text>
            <View style={styles.typeRow}>
              {(['active', 'passive'] as const).map((t) => {
                const isSelected = watch('type') === t;
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setValue('type', t)}
                    style={[styles.typeOption, isSelected && styles.typeOptionSelected]}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.typeLabel, isSelected && styles.typeLabelSelected]}>
                      {t === 'active' ? 'Aktif' : 'Pasif'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Date */}
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, value } }) => (
              <DateInput
                label="Tanggal"
                value={value}
                onChange={onChange}
                error={errors.date?.message}
              />
            )}
          />

          {/* Note */}
          <Controller
            control={control}
            name="note"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Catatan (opsional)"
                placeholder="Contoh: bonus akhir tahun"
                value={value}
                onChangeText={onChange}
                multiline
                numberOfLines={3}
                style={{ height: 72, textAlignVertical: 'top' }}
              />
            )}
          />

          {/* Save */}
          <Button
            title={isEdit ? 'Simpan perubahan' : 'Simpan'}
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            fullWidth
            style={styles.saveBtn}
          />

          {/* Delete */}
          {isEdit && (
            <Button
              title="Hapus uang masuk"
              onPress={handleDelete}
              variant="danger"
              fullWidth
              style={styles.deleteBtn}
            />
          )}
      </KeyboardForm>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  scroll: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: {
    padding: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  fieldGroup: {
    marginBottom: SPACING.md,
  },
  fieldLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    fontWeight: '500',
  },
  chipsRow: {
    gap: SPACING.sm,
    paddingRight: SPACING.xl,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.income,
    borderColor: COLORS.income,
  },
  chipEmoji: {
    fontSize: FONTS.md,
  },
  chipLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipLabelSelected: {
    color: COLORS.onPrimary,
  },
  typeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  typeOption: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  typeOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '18',
  },
  typeLabel: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  typeLabelSelected: {
    color: COLORS.primary,
  },
  hint: {
    fontSize: FONTS.xs,
    color: COLORS.textMuted,
    marginTop: -SPACING.sm,
    marginBottom: SPACING.md,
  },
  errorText: {
    fontSize: FONTS.sm,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
  saveBtn: {
    marginBottom: SPACING.md,
  },
  deleteBtn: {
    marginBottom: SPACING.md,
  },
});
