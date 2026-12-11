import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Card, Text, FlashText, ProgressBar } from "../../../components/common";
import { COLORS, FONTS, ICON_SIZES, RADIUS, SPACING } from "../../../theme";
import { formatCompact, formatCurrency } from "../../../utils/currency";
import { goalStatus } from "../../../services/GoalService";
import { useRootNavigation } from "../../../navigation/types";
import { useGoals } from "../../goal/useGoals";
import { SectionTitle } from "./SectionTitle";
import type { DashboardData } from "../hooks/useDashboardData";

type Summary = DashboardData["summary"];

const ICON = 28;

function MetaRow({
  icon,
  color,
  label,
  value,
  onPress,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string;
  label: string;
  value: number;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.metaRow} onPress={onPress} activeOpacity={0.7} accessibilityRole="button">
      <View style={[styles.metaIcon, { backgroundColor: color + "1A" }]}>
        <MaterialIcons name={icon} size={ICON_SIZES.sm} color={color} />
      </View>
      <Text style={styles.metaLabel}>{label}</Text>
      <FlashText watch={value} id={label} style={styles.metaValue}>
        {formatCurrency(value)}
      </FlashText>
    </TouchableOpacity>
  );
}

/** Posisi uang: bisa dipakai vs tabungan, lalu aset & semua goal aktif. Satu kartu, tanpa sel kosong. */
export function SummaryGrid({ summary }: { summary: Summary }) {
  const nav = useRootNavigation();
  const cash = summary.cash;
  const savings = summary.totalSavings;
  const openWallet = () => nav.navigate("Tabs", { screen: "Wallet" });
  const active = useGoals()
    .filter((g) => !g.done)
    .sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));

  const extras: React.ComponentProps<typeof MetaRow>[] = [
    ...(summary.totalInvestment > 0
      ? [{ icon: "trending-up" as const, color: COLORS.investment, label: "Investasi", value: summary.totalInvestment, onPress: () => nav.navigate("Investments") }]
      : []),
    ...(summary.totalAssets > 0
      ? [{ icon: "diamond" as const, color: COLORS.asset, label: "Aset", value: summary.totalAssets, onPress: () => nav.navigate("Assets") }]
      : []),
    ...(summary.recurringIncome > 0
      ? [{ icon: "event-repeat" as const, color: COLORS.income, label: "Pemasukan rutin/bln", value: summary.recurringIncome, onPress: () => nav.navigate("Recurring") }]
      : []),
  ];

  const cashFlex = Math.max(cash, 0);
  const saveFlex = Math.max(savings, 0);
  const showSplit = cashFlex > 0 || saveFlex > 0;

  return (
    <>
      <SectionTitle icon="account-balance-wallet" action={{ label: "Dompet", onPress: openWallet }}>
        Posisi uang
      </SectionTitle>
      <Card padding={SPACING.lg}>
        <TouchableOpacity onPress={openWallet} activeOpacity={0.8} accessibilityRole="button" accessibilityLabel="Buka dompet">
          <View style={styles.pair}>
            <View style={styles.pairCol}>
              <Text style={styles.pairLabel}>Bisa dipakai</Text>
              <FlashText watch={cash} id="cash" style={[styles.pairValue, cash < 0 && styles.pairNeg]} numberOfLines={1}>
                {formatCompact(cash)}
              </FlashText>
            </View>
            <View style={styles.pairCol}>
              <Text style={styles.pairLabel}>Tabungan</Text>
              <FlashText watch={savings} id="savings" style={styles.pairValue} numberOfLines={1}>
                {formatCompact(savings)}
              </FlashText>
            </View>
          </View>
          {showSplit && (
            <View style={styles.split}>
              {cashFlex > 0 && <View style={[styles.splitPart, { flex: cashFlex, backgroundColor: COLORS.primary }]} />}
              {saveFlex > 0 && <View style={[styles.splitPart, { flex: saveFlex, backgroundColor: COLORS.saving }]} />}
            </View>
          )}
        </TouchableOpacity>

        {extras.length > 0 && (
          <View style={styles.block}>
            {extras.map((row) => (
              <MetaRow key={row.label} {...row} />
            ))}
          </View>
        )}

        <View style={styles.block}>
          {active.length === 0 ? (
            <TouchableOpacity
              style={styles.goalEmpty}
              onPress={() => nav.navigate("Goals", { screen: "GoalForm", params: {} })}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <View style={[styles.metaIcon, { backgroundColor: COLORS.saving + "1A" }]}>
                <MaterialIcons name="add" size={ICON_SIZES.sm} color={COLORS.saving} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.metaLabel}>Buat goal</Text>
                <Text style={styles.goalEmptySub}>Dana darurat, liburan, DP. Dari setoran Tabungan.</Text>
              </View>
              <MaterialIcons name="chevron-right" size={ICON_SIZES.md} color={COLORS.textMuted} />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={styles.goalHead}
                onPress={() => nav.navigate("Goals")}
                activeOpacity={0.7}
                accessibilityRole="button"
              >
                <View style={[styles.metaIcon, { backgroundColor: COLORS.saving + "1A" }]}>
                  <MaterialIcons name="flag" size={ICON_SIZES.sm} color={COLORS.saving} />
                </View>
                <Text style={styles.metaLabel}>Goal</Text>
                <Text style={styles.goalCount}>{active.length}</Text>
                <MaterialIcons name="chevron-right" size={ICON_SIZES.md} color={COLORS.textMuted} />
              </TouchableOpacity>
              {active.map((g) => {
                const status = goalStatus(g);
                return (
                  <TouchableOpacity
                    key={g.id}
                    style={styles.goalItem}
                    onPress={() => nav.navigate("Goals", { screen: "GoalDetail", params: { id: g.id } })}
                    activeOpacity={0.7}
                  >
                    <View style={styles.goalTop}>
                      <MaterialIcons
                        name={g.icon as keyof typeof MaterialIcons.glyphMap}
                        size={ICON_SIZES.sm}
                        color={COLORS.saving}
                      />
                      <Text style={styles.goalName} numberOfLines={1}>{g.name}</Text>
                      {status && (
                        <View style={[styles.badge, { backgroundColor: status.bg }]}>
                          <Text style={[styles.badgeText, { color: status.color }]}>{status.label}</Text>
                        </View>
                      )}
                    </View>
                    <ProgressBar progress={g.progress} color={COLORS.saving} height={6} style={styles.goalBar} />
                    <View style={styles.goalFoot}>
                      <FlashText watch={g.saved} id={g.id} style={styles.goalSub}>
                        {formatCurrency(Math.max(g.saved, 0))} / {formatCurrency(g.target)}
                      </FlashText>
                      {g.perMonth ? (
                        <Text style={styles.goalSub}>{formatCurrency(Math.ceil(g.perMonth))}/bln</Text>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </>
          )}
        </View>
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  pair: { flexDirection: "row", gap: SPACING.md },
  pairCol: { flex: 1, minWidth: 0 },
  pairLabel: { fontSize: FONTS.xs, fontWeight: "600", color: COLORS.textSecondary },
  pairValue: { fontSize: FONTS.xxl, fontWeight: "800", color: COLORS.text, marginTop: 2, fontVariant: ["tabular-nums"] },
  pairNeg: { color: COLORS.dangerText },
  split: {
    flexDirection: "row",
    height: 8,
    gap: 3,
    marginTop: SPACING.md,
    borderRadius: RADIUS.round,
    overflow: "hidden",
    backgroundColor: COLORS.subtleBg,
  },
  splitPart: { height: 8, minWidth: 8, borderRadius: RADIUS.round },
  block: { marginTop: SPACING.lg, paddingTop: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.border },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    minHeight: 44,
  },
  metaIcon: {
    width: ICON,
    height: ICON,
    borderRadius: RADIUS.round,
    alignItems: "center",
    justifyContent: "center",
  },
  metaLabel: { flex: 1, fontSize: FONTS.md, fontWeight: "600", color: COLORS.text },
  metaValue: { fontSize: FONTS.md, fontWeight: "700", color: COLORS.text, fontVariant: ["tabular-nums"] },
  goalHead: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, minHeight: 44 },
  goalCount: { fontSize: FONTS.sm, fontWeight: "700", color: COLORS.textSecondary },
  goalEmpty: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, minHeight: 44 },
  goalEmptySub: { fontSize: FONTS.xs, color: COLORS.textSecondary, marginTop: 2 },
  goalItem: { paddingTop: SPACING.md },
  goalTop: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  goalName: { flex: 1, fontSize: FONTS.md, fontWeight: "600", color: COLORS.text },
  badge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.round },
  badgeText: { fontSize: FONTS.xs, fontWeight: "700" },
  goalBar: { marginTop: SPACING.sm },
  goalFoot: { flexDirection: "row", justifyContent: "space-between", marginTop: SPACING.xs },
  goalSub: { fontSize: FONTS.sm, color: COLORS.textSecondary },
});
