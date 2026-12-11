import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, StyleSheet, TextStyle, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, FONTS } from '../../theme';
import { formatCompact, formatCurrency } from '../../utils/currency';
import { hasRecentUpsert, isRecentInsert } from '../../utils/dataFlash';

const GREEN_ON = rgba(COLORS.income, 0.78);
const GREEN_OFF = rgba(COLORS.income, 0);
const RED_ON = rgba(COLORS.expense, 0.78);
const RED_OFF = rgba(COLORS.expense, 0);
const HOLD_MS = 700;
const FADE_MS = 400;
const COUNT_MS = 800;

function rgba(hex: string, a: number) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Ambil angka dari watch (nominal, Rp, 6,2jt, −10rb). */
function toAmount(v: string | number): number | null {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const raw = v.trim();
  if (!raw) return null;
  const sign = /^(−|-|–)/.test(raw) ? -1 : 1;
  const lower = raw.toLowerCase();
  const mult = lower.includes('jt') ? 1_000_000 : lower.includes('rb') ? 1_000 : lower.endsWith('m') ? 1_000_000_000 : 1;
  const n = parseFloat(lower.replace(/\./g, '').replace(',', '.').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? sign * n * mult : null;
}

function childText(node: React.ReactNode): string | null {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (!Array.isArray(node)) return null;
  const parts: string[] = [];
  for (const n of node) {
    if (typeof n === 'string' || typeof n === 'number') parts.push(String(n));
    else if (n == null || typeof n === 'boolean') continue;
    else return null;
  }
  return parts.join('');
}

/** Ikuti gaya teks asli: Rp, 1,5jt, tanda +/−, awalan Sisa/Selisih. */
function formatLike(sample: string, value: number): string {
  const hasRp = /rp/i.test(sample);
  const compact = !hasRp && /(jt|rb|\dM)\b/i.test(sample);
  const prefix = sample.match(/^(Sisa |Selisih )/i)?.[1] ?? '';
  const wantSign = /^[+\-−]/.test(sample.trim()) || /Selisih /i.test(sample);
  const abs = Math.abs(value);
  const body = hasRp ? formatCurrency(abs) : compact ? formatCompact(abs) : String(Math.round(abs));
  if (wantSign) return `${prefix}${value >= 0 ? '+' : '−'}${body}`;
  if (value < 0) return `${prefix}−${body}`;
  return `${prefix}${body}`;
}

function takeColor(style: StyleProp<TextStyle>): string {
  const color = StyleSheet.flatten(style)?.color;
  return typeof color === 'string' ? color : COLORS.text;
}

function isLight(color: string) {
  if (color === COLORS.heroText) return true;
  const h = color.replace('#', '');
  if (h.length !== 6) return false;
  const n = parseInt(h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.72;
}

function deltaLabel(prev: number, next: number) {
  const d = next - prev;
  if (Math.abs(d) < 1) return null;
  return `${d > 0 ? '+' : '−'}${formatCompact(Math.abs(d))}`;
}

/**
 * Ticker: angka jalan naik/turun + selisih. Angka asli tidak kedip warna.
 * Baris baru di list: hitung dari 0. Hanya setelah tambah/ubah data.
 */
export function FlashText({
  watch,
  id = '',
  style,
  numberOfLines,
  children,
  flashNumber = false,
}: {
  watch: string | number;
  id?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  children: React.ReactNode;
  /** true = angka asli ikut kedip hijau/merah. Default mati. */
  flashNumber?: boolean;
}) {
  const focused = useIsFocused();
  const reduce = useReducedMotion();
  const glow = useSharedValue(0);
  const dir = useSharedValue(1);
  const shown = useSharedValue(0);
  const counting = useSharedValue(0);
  const prevId = useRef(id);
  const seen = useRef(watch);
  const ready = useRef(false);
  const gen = useRef(0);
  const sample = useRef('');
  const pendingEnter = useRef(false);
  const [delta, setDelta] = useState<string | null>(null);
  const [up, setUp] = useState(true);
  const [tick, setTick] = useState<number | null>(null);

  const flat = StyleSheet.flatten(style) ?? {};
  const restColor = takeColor(style);
  const restStyle = { ...flat };
  delete restStyle.color;
  const keepText = isLight(restColor);

  const clearAnim = (g: number) => {
    if (gen.current !== g) return;
    setDelta(null);
    setTick(null);
    counting.value = 0;
  };

  useAnimatedReaction(
    () => Math.round(shown.value),
    (v, prev) => {
      if (counting.value < 1) return;
      if (v !== prev) runOnJS(setTick)(v);
    },
  );

  useEffect(() => {
    const startFlash = (from: number, to: number) => {
      const goingUp = to > from;
      dir.value = goingUp ? 1 : -1;
      setUp(goingUp);
      setDelta(deltaLabel(from, to));
      sample.current = childText(children) ?? '';
      const g = ++gen.current;
      counting.value = 1;
      shown.value = from;
      setTick(Math.round(from));
      shown.value = withTiming(to, { duration: COUNT_MS, easing: Easing.out(Easing.cubic) });
      glow.value = 1;
      glow.value = withDelay(
        HOLD_MS,
        withTiming(0, { duration: FADE_MS, easing: Easing.out(Easing.cubic) }, (fin) => {
          if (fin) runOnJS(clearAnim)(g);
        }),
      );
    };

    const enterIfNew = () => {
      if (!id || reduce || !isRecentInsert(id)) {
        pendingEnter.current = false;
        return false;
      }
      if (!focused) {
        pendingEnter.current = true;
        return false;
      }
      pendingEnter.current = false;
      const to = toAmount(watch);
      if (to === null || Math.abs(to) < 1) return false;
      startFlash(0, to);
      return true;
    };

    if (!ready.current) {
      ready.current = true;
      prevId.current = id;
      seen.current = watch;
      enterIfNew();
      return;
    }
    if (prevId.current !== id) {
      prevId.current = id;
      seen.current = watch;
      enterIfNew();
      return;
    }
    if (seen.current === watch) {
      if (pendingEnter.current) enterIfNew();
      return;
    }
    if (!focused) return;
    pendingEnter.current = false;
    const prev = toAmount(seen.current);
    const next = toAmount(watch);
    seen.current = watch;
    if (reduce || prev === null || next === null || next === prev) return;
    if (!hasRecentUpsert()) return;
    startFlash(prev, next);
  }, [id, watch, focused, reduce, glow, dir, shown, counting, children]);

  const wrapAnim = useAnimatedStyle(() => {
    if (!flashNumber) return { backgroundColor: GREEN_OFF };
    const isUp = dir.value >= 0;
    return {
      backgroundColor: interpolateColor(glow.value, [0, 1], isUp ? [GREEN_OFF, GREEN_ON] : [RED_OFF, RED_ON]),
    };
  });

  const textAnim = useAnimatedStyle(() => {
    if (!flashNumber) return { color: restColor };
    const isUp = dir.value >= 0;
    const peak = keepText ? restColor : isUp ? COLORS.income : COLORS.expense;
    return { color: interpolateColor(glow.value, [0, 1], [restColor, peak]) };
  });

  const deltaAnim = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ translateY: interpolate(glow.value, [0, 1], [-8, 0]) }],
  }));

  const rolling = tick !== null && sample.current ? formatLike(sample.current, tick) : null;

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Animated.Text numberOfLines={numberOfLines} style={[restStyle, styles.pad, wrapAnim, textAnim]}>
        {rolling ?? children}
      </Animated.Text>
      {delta ? (
        <Animated.Text
          numberOfLines={1}
          style={[styles.delta, { color: up ? COLORS.income : COLORS.expense }, deltaAnim]}
        >
          {delta}
        </Animated.Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexShrink: 0,
    gap: 4,
  },
  pad: {
    borderRadius: 6,
    paddingHorizontal: 4,
    overflow: 'hidden',
  },
  delta: {
    fontSize: FONTS.xs,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});
