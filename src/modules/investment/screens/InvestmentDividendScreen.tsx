import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { useRealm, useObject } from '@realm/react';
import { linkedAssetAccountId, mainAccountId } from '../../../services/AllocationService';
import { AccountPicker } from '../../finance/components/AccountPicker';
import Realm from 'realm';

import { COLORS, FONTS, ICON_SIZES, SPACING } from '../../../theme';
import { KeyboardForm } from '../../../components/common/KeyboardForm';
import { Button } from '../../../components/common/Button';
import { BackButton } from '../../../components/common/BackButton';
import { CurrencyInput } from '../../../components/common/CurrencyInput';

import { InvestmentModel } from '../../../models/InvestmentModel';
import { IncomeModel } from '../../../models/IncomeModel';
import { parseCurrency } from '../../../utils/currency';
import { today } from '../../../utils/date';
import { afterDataCommit } from '../../../utils/afterDataCommit';

import type { InvestmentStackParamList } from './InvestmentListScreen';

type Props = NativeStackScreenProps<InvestmentStackParamList, 'InvestmentDividend'>;

export function InvestmentDividendScreen({ navigation, route }: Props) {
  const { id } = route.params;
  const realm = useRealm();
  const investment = useObject(InvestmentModel, new Realm.BSON.ObjectId(id));

  const [dividendAmountInput, setDividendAmountInput] = useState('');
  const [accountId, setAccountId] = useState(
    () => linkedAssetAccountId(realm, `investment:${id}`) || mainAccountId(realm),
  );


  if (!investment) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} color={COLORS.text} />
        </View>
      </SafeAreaView>
    );
  }

  const dividendAmount = parseCurrency(dividendAmountInput);

  const confirmDividend = () => {
    if (!dividendAmount || dividendAmount <= 0) {
      Alert.alert('Nominal belum diisi', 'Isi dividen yang kamu terima.');
      return;
    }
    if (!accountId) {
      Alert.alert('Kantong belum dipilih', 'Pilih kantong yang menerima dividen.');
      return;
    }
    realm.write(() => {
      realm.create(IncomeModel, {
        category: 'Dividen',
        amount: dividendAmount,
        allocationCash: dividendAmount,
        allocationDebt: 0,
        allocationSavings: 0,
        date: today(),
        note: `Dividen ${investment.name}`,
        type: 'passive',
        accountId,
        ref: `dividend:${id}`,
      });
    });
    afterDataCommit(() => navigation.goBack());
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} color={COLORS.text} />
        <View style={styles.headerTitleRow}>
          <MaterialIcons name="payments" size={ICON_SIZES.md} color={COLORS.text} />
          <Text style={styles.headerTitle}>Catat dividen</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardForm scrollStyle={styles.scroll} contentContainerStyle={styles.content}>
          <View style={styles.assetBox}>
            <Text style={styles.assetLabel}>Aset</Text>
            <Text style={styles.assetName}>{investment.name}</Text>
          </View>

          <Text style={styles.fieldLabel}>Nominal dividen</Text>
          <CurrencyInput
            value={dividendAmountInput}
            onChangeText={setDividendAmountInput}
            placeholder="500.000"
          />

          <AccountPicker label="Masuk ke" value={accountId} onChange={setAccountId} />
          <Text style={styles.dividendHint}>
            Wajib. Dividen masuk ke kantong ini, tercatat sebagai pemasukan "Dividen {investment.name}".
          </Text>

          <Button title="Simpan" onPress={confirmDividend} fullWidth style={styles.saveBtn} />
      </KeyboardForm>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  headerTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text },
  scroll: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  assetBox: { backgroundColor: COLORS.subtleBg, borderRadius: 12, padding: SPACING.md, marginBottom: SPACING.md },
  assetLabel: { fontSize: FONTS.xs, color: COLORS.textMuted },
  assetName: { fontSize: FONTS.md, fontWeight: '700', color: COLORS.text, marginTop: 2 },
  fieldLabel: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs, fontWeight: '500', marginTop: SPACING.sm },
  dividendHint: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: SPACING.md, lineHeight: 17 },
  saveBtn: { marginTop: SPACING.lg },
});
