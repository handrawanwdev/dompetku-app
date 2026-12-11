import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, StatusBar, TouchableOpacity, Alert, Modal, Pressable } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRealm } from '@realm/react';

import { COLORS, FONTS, ICON_SIZES, SPACING, RADIUS, SHADOWS } from '../../../theme';
import { Text, Button, CurrencyInput, KeyboardShift, FlashText } from '../../../components/common';
import { accountLabel, accountTypeMeta, addAdjustment, allocateUnassigned } from '../../../services/AccountService';
import { formatCurrency } from '../../../utils/currency';
import { useRootNavigation } from '../../../navigation/types';
import { useAccounts } from '../useAccounts';

/** Tab Dompet: saldo total dan di kantong mana saja uangnya (BCA, Blu, GoPay, tunai…). */
export function WalletScreen() {
  const nav = useRootNavigation();
  const realm = useRealm();
  const insets = useSafeAreaInsets();
  const { list, totals, unassigned } = useAccounts();
  const [allocOpen, setAllocOpen] = useState(false);
  const [spent, setSpent] = useState('');
  const hasAccounts = list.length > 0;
  const showUnassigned = hasAccounts && Math.abs(unassigned) >= 1;

  const daily = list.filter((a) => !a.account.isSavings);
  const saved = list.filter((a) => a.account.isSavings);
  const sum = (xs: typeof list) => xs.reduce((s, a) => s + a.balance, 0);
  // Tabungan yang ditandai lewat Sisihkan tapi uangnya masih di kantong harian.
  // Dihitung di grup Tabungan (bukan Sehari-hari) supaya sama dengan Dashboard.
  const marked = totals.markedSavings;
  const showMarked = hasAccounts && Math.abs(marked) >= 1;
  // Total grup = angka Bisa dipakai & Tabungan di Dashboard (getBalances).
  const dailyTotal = totals.spendable;
  const savedTotal = totals.savings;
  const groups = [
    { key: 'daily', title: 'Sehari-hari', icon: 'account-balance-wallet' as const, color: COLORS.primary, items: daily, total: dailyTotal },
    { key: 'savings', title: 'Tabungan', icon: 'lock' as const, color: COLORS.saving, items: saved, total: savedTotal },
  ].filter((g) => g.items.length > 0 || g.key === 'savings' || showUnassigned || showMarked);

  const renderPocket = (a: (typeof list)[number], i: number) => {
    const m = accountTypeMeta(a.account.type);
    return (
      <TouchableOpacity
        key={a.id}
        style={[styles.row, i > 0 && styles.rowBorder]}
        onPress={() => nav.navigate('AccountDetail', { id: a.id })}
        activeOpacity={0.7}
      >
        <View style={[styles.icon, { backgroundColor: m.color + '1A' }]}>
          <MaterialIcons name={m.icon} size={ICON_SIZES.md} color={m.color} />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>{a.account.name}</Text>
            {a.account.isMain && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Utama</Text>
              </View>
            )}
          </View>
          <Text style={styles.meta} numberOfLines={1}>
            {a.account.subName || m.label}
          </Text>
        </View>
        <FlashText watch={a.balance} id={a.id} style={[styles.amount, a.balance < 0 && { color: COLORS.dangerText }]}>
          {formatCurrency(a.balance)}
        </FlashText>
        <MaterialIcons name="chevron-right" size={ICON_SIZES.md} color={COLORS.textMuted} />
      </TouchableOpacity>
    );
  };

  const closeAlloc = () => {
    setAllocOpen(false);
    setSpent('');
  };

  const putInPocket = (id: string) => {
    realm.write(() => allocateUnassigned(realm, id));
    closeAlloc();
  };

  const writeOffUnassigned = () => {
    const max = Math.max(0, Math.round(unassigned));
    const n = parseInt(spent || '0', 10) || 0;
    if (n < 1) {
      Alert.alert('Nominal belum diisi', 'Isi berapa yang sudah terpakai.');
      return;
    }
    if (n > max) {
      Alert.alert('Kelebihan', `Selisih yang belum masuk kantong cuma ${formatCurrency(max)}.`);
      return;
    }
    realm.write(() => addAdjustment(realm, '', -n));
    closeAlloc();
  };

  const fixUnassigned = () => {
    if (unassigned > 0) {
      setSpent('');
      setAllocOpen(true);
    } else {
      Alert.alert(
        'Selisih saldo',
        `Saldo di kantong ${formatCurrency(-unassigned)} lebih besar dari yang tercatat, biasanya karena ada uang keluar yang dicatat tanpa kantong.\n\nSamakan supaya saldo total ikut saldo kantong?`,
        [
          { text: 'Nanti', style: 'cancel' },
          { text: 'Samakan', onPress: () => realm.write(() => addAdjustment(realm, '', -unassigned)) },
        ],
      );
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Dompet</Text>
          <TouchableOpacity
            style={styles.historyBtn}
            onPress={() => nav.navigate('Activity')}
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityLabel="Riwayat semua aktivitas"
          >
            <MaterialIcons name="history" size={ICON_SIZES.md} color={COLORS.primary} />
            <Text style={styles.historyLabel}>Riwayat</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>Saldo total</Text>
          <FlashText watch={totals.total} style={styles.heroAmount} numberOfLines={1}>
            {formatCurrency(totals.total)}
          </FlashText>
          {hasAccounts && (
            <>
              {/* Porsi sehari-hari vs tabungan, sama dengan total grup di bawah */}
              {dailyTotal > 0 && savedTotal > 0 && (
                <View style={styles.split}>
                  <View style={[styles.splitPart, { flex: dailyTotal, backgroundColor: COLORS.heroText }]} />
                  <View style={[styles.splitPart, { flex: savedTotal, backgroundColor: COLORS.incomeLight }]} />
                </View>
              )}
              <View style={styles.legend}>
                <Legend color={COLORS.heroText} label="Sehari-hari" value={dailyTotal} />
                <Legend color={COLORS.incomeLight} label="Tabungan" value={savedTotal} />
              </View>
              <View style={styles.actions}>
                <HeroAction icon="swap-horiz" label="Pindah saldo" onPress={() => nav.navigate('TransferForm', {})} disabled={list.length < 2} />
                <HeroAction icon="add" label="Tambah kantong" onPress={() => nav.navigate('AccountForm', {})} />
              </View>
            </>
          )}
        </View>

        {hasAccounts ? (
          <>
            {groups.map((g) => (
              <View key={g.key}>
                <View style={styles.sectionHead}>
                  <MaterialIcons name={g.icon} size={ICON_SIZES.sm} color={g.color} />
                  <Text style={styles.section}>{g.title}</Text>
                  <FlashText watch={g.total} id={g.key} style={styles.sectionTotal}>
                    {formatCurrency(g.total)}
                  </FlashText>
                </View>
                <View style={styles.list}>
                  {g.items.map((a, i) => renderPocket(a, i))}
                  {g.key === 'daily' && showUnassigned && (
                    <TouchableOpacity style={[styles.row, g.items.length > 0 && styles.rowBorder]} onPress={fixUnassigned} activeOpacity={0.7}>
                      <View style={[styles.icon, { backgroundColor: COLORS.warningBg }]}>
                        <MaterialIcons name="help-outline" size={ICON_SIZES.md} color={COLORS.warningText} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.name}>{unassigned > 0 ? 'Belum masuk kantong' : 'Selisih saldo'}</Text>
                        <Text style={styles.meta}>{unassigned > 0 ? 'Ketuk, pilih kantong' : 'Ketuk untuk merapikan'}</Text>
                      </View>
                      <FlashText watch={unassigned} id="unassigned" style={[styles.amount, { color: COLORS.warningText }]}>
                        {formatCurrency(unassigned)}
                      </FlashText>
                    </TouchableOpacity>
                  )}
                  {showMarked && (
                    <View style={[styles.row, (g.items.length > 0 || (g.key === 'daily' && showUnassigned)) && styles.rowBorder]}>
                      <View style={[styles.icon, { backgroundColor: COLORS.saving + '1A' }]}>
                        <MaterialIcons name="bookmark-border" size={ICON_SIZES.md} color={COLORS.saving} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.name}>{g.key === 'daily' ? 'Sudah disisihkan' : 'Disisihkan di kantong harian'}</Text>
                        <Text style={styles.meta}>
                          {g.key === 'daily' ? 'Dihitung sebagai tabungan, bukan bisa dipakai' : 'Uangnya masih di kantong sehari-hari'}
                        </Text>
                      </View>
                      <FlashText watch={marked} id={`marked-${g.key}`} style={[styles.amount, { color: COLORS.textMuted }]}>
                        {g.key === 'daily' ? '−' : ''}
                        {formatCurrency(marked)}
                      </FlashText>
                    </View>
                  )}
                  {g.key === 'savings' && g.items.length === 0 && (
                    <TouchableOpacity style={[styles.row, showMarked && styles.rowBorder]} onPress={() => nav.navigate('AccountForm', { savings: true })} activeOpacity={0.7}>
                      <View style={[styles.icon, { backgroundColor: COLORS.saving + '1A' }]}>
                        <MaterialIcons name="add" size={ICON_SIZES.md} color={COLORS.saving} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.name}>Tambah kantong tabungan</Text>
                        <Text style={styles.meta}>Contoh Blu atau Jago, tempat menyimpan uang yang disisihkan</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                </View>
                {g.key === 'savings' && g.items.length > 0 && (
                  <Text style={styles.footnote}>
                    Saat Sisihkan ke Tabungan, pilih kantong tabungan supaya uangnya ikut pindah ke sana.
                  </Text>
                )}
              </View>
            ))}
          </>
        ) : (
          <View style={styles.empty}>
            <MaterialIcons name="account-balance-wallet" size={40} color={COLORS.primary} />
            <Text style={styles.emptyTitle}>Uangmu ada di mana saja?</Text>
            <Text style={styles.emptyText}>
              Tambahkan rekening dan e-wallet kamu, misal BCA, Blu, GoPay, atau tunai. Saldo kantong mulai dari 0, lalu bertambah dari uang masuk dan berkurang dari uang keluar.
            </Text>
            <Button title="Tambah kantong pertama" onPress={() => nav.navigate('AccountForm', {})} fullWidth style={{ marginTop: SPACING.lg }} />
          </View>
        )}
      </ScrollView>

      <Modal visible={allocOpen} transparent animationType="slide" onRequestClose={closeAlloc} statusBarTranslucent>
        <KeyboardShift style={styles.sheetAvoid}>
        <Pressable style={styles.overlay} onPress={closeAlloc} accessibilityLabel="Tutup" />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + SPACING.lg }]} pointerEvents="auto">
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Masukkan ke kantong</Text>
          <Text style={styles.sheetSub}>
            {formatCurrency(unassigned)} tercatat tapi belum ada di kantong. Pilih tempatnya. Saldo total tidak berubah.
          </Text>
          <ScrollView style={styles.sheetList} bounces={false} keyboardShouldPersistTaps="handled">
            {list.map((a) => {
              const m = accountTypeMeta(a.account.type);
              return (
                <TouchableOpacity
                  key={a.id}
                  style={styles.option}
                  onPress={() => putInPocket(a.id)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.optionIcon, { backgroundColor: (a.account.isSavings ? COLORS.saving : m.color) + '1A' }]}>
                    <MaterialIcons name={a.account.isSavings ? 'lock' : m.icon} size={ICON_SIZES.md} color={a.account.isSavings ? COLORS.saving : m.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.optionLabel}>{accountLabel(a.account)}</Text>
                    <Text style={styles.optionSub}>Saldo {formatCurrency(a.balance)}</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={ICON_SIZES.md} color={COLORS.textMuted} />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <View style={styles.spentBox}>
            <View style={styles.spentHead}>
              <Text style={styles.spentLabel}>Sudah terpakai</Text>
              <TouchableOpacity onPress={() => setSpent(String(Math.max(0, Math.round(unassigned))))} hitSlop={8} activeOpacity={0.7}>
                <Text style={styles.spentAll}>Isi semua</Text>
              </TouchableOpacity>
            </View>
            <CurrencyInput value={spent} onChangeText={setSpent} placeholder="0" />
            <Text style={styles.spentHint}>
              {(() => {
                const max = Math.max(0, Math.round(unassigned));
                const n = parseInt(spent || '0', 10) || 0;
                const left = Math.max(0, max - n);
                if (n < 1) return `Maksimal ${formatCurrency(max)}. Sisa tetap belum masuk kantong.`;
                if (n > max) return `Kelebihan. Selisih cuma ${formatCurrency(max)}.`;
                return left >= 1
                  ? `Hapus ${formatCurrency(n)} dari saldo total. Sisa ${formatCurrency(left)} tetap belum masuk kantong.`
                  : `Hapus ${formatCurrency(n)} dari saldo total. Selisihnya habis.`;
              })()}
            </Text>
            <Button title="Hapus yang sudah terpakai" onPress={writeOffUnassigned} variant="danger" fullWidth />
          </View>
        </View>
        </KeyboardShift>
      </Modal>
    </SafeAreaView>
  );
}

function Legend({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <View style={styles.legendItem}>
      <View style={styles.legendHead}>
        <View style={[styles.legendDot, { backgroundColor: color }]} />
        <Text style={styles.legendLabel}>{label}</Text>
      </View>
      <FlashText watch={value} id={label} style={styles.legendValue} numberOfLines={1}>
        {formatCurrency(value)}
      </FlashText>
    </View>
  );
}

function HeroAction({
  icon,
  label,
  onPress,
  disabled,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.action, disabled && { opacity: 0.4 }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <MaterialIcons name={icon} size={ICON_SIZES.md} color={COLORS.heroText} />
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.md },
  title: { fontSize: FONTS.xxl, fontWeight: '800', color: COLORS.text },
  historyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primarySoft,
  },
  historyLabel: { fontSize: FONTS.sm, fontWeight: '700', color: COLORS.primary },
  hero: { backgroundColor: COLORS.primaryDark, borderRadius: RADIUS.xl, padding: SPACING.xl, ...SHADOWS.lg },
  heroLabel: { fontSize: FONTS.sm, color: COLORS.heroMuted, fontWeight: '600' },
  heroAmount: { fontSize: FONTS.xxxl, fontWeight: '800', color: COLORS.heroText, marginTop: SPACING.xs, letterSpacing: -0.5 },
  split: { flexDirection: 'row', height: 8, gap: 3, marginTop: SPACING.lg },
  splitPart: { height: 8, minWidth: 8, borderRadius: RADIUS.round },
  legend: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.md },
  legendItem: { flex: 1 },
  legendHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontSize: FONTS.xs, color: COLORS.heroMuted, fontWeight: '600' },
  legendValue: { fontSize: FONTS.md, color: COLORS.heroText, fontWeight: '700', marginTop: 2 },
  actions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.lg },
  action: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  actionLabel: { fontSize: FONTS.sm, fontWeight: '700', color: COLORS.heroText },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, marginTop: SPACING.xl, marginBottom: SPACING.sm },
  section: { flex: 1, fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text },
  sectionTotal: { flexShrink: 0, fontSize: FONTS.md, fontWeight: '700', color: COLORS.textSecondary, fontVariant: ['tabular-nums'] },
  list: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, paddingVertical: SPACING.md, minHeight: 64 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.subtleBg },
  icon: { width: 40, height: 40, borderRadius: RADIUS.round, alignItems: 'center', justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  name: { fontSize: FONTS.md, fontWeight: '700', color: COLORS.text, flexShrink: 1 },
  badge: { backgroundColor: COLORS.primarySoft, borderRadius: RADIUS.round, paddingHorizontal: 6, paddingVertical: 1 },
  badgeText: { fontSize: FONTS.xs, fontWeight: '700', color: COLORS.primary },
  meta: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginTop: 2 },
  amount: { flexShrink: 0, fontSize: FONTS.md, fontWeight: '700', color: COLORS.text, fontVariant: ['tabular-nums'] },
  footnote: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: SPACING.md, lineHeight: 18 },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    padding: SPACING.xl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text, marginTop: SPACING.md },
  emptyText: { fontSize: FONTS.sm, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.sm, lineHeight: 20 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: COLORS.overlay, zIndex: 0 },
  sheetAvoid: { flex: 1 },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    zIndex: 2,
    elevation: 16,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  sheetTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text },
  sheetSub: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginTop: SPACING.xs, marginBottom: SPACING.md, lineHeight: 20 },
  sheetList: { maxHeight: 220 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
  },
  optionIcon: { width: 36, height: 36, borderRadius: RADIUS.round, alignItems: 'center', justifyContent: 'center' },
  optionLabel: { fontSize: FONTS.md, fontWeight: '600', color: COLORS.text },
  optionSub: { fontSize: FONTS.xs, color: COLORS.textSecondary, marginTop: 1 },
  spentBox: { borderTopWidth: 1, borderTopColor: COLORS.subtleBg, paddingTop: SPACING.md, marginTop: SPACING.sm },
  spentHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.xs },
  spentLabel: { fontSize: FONTS.sm, fontWeight: '600', color: COLORS.textSecondary },
  spentAll: { fontSize: FONTS.sm, fontWeight: '700', color: COLORS.primary },
  spentHint: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: -SPACING.sm, marginBottom: SPACING.md, lineHeight: 18 },
});
