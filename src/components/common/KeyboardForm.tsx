import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

type Measurable = {
  measureInWindow: (cb: (x: number, y: number, w: number, h: number) => void) => void;
};

type ScrollToNode = (node: Measurable | null) => void;

const KeyboardFormContext = createContext<ScrollToNode | null>(null);

const EXTRA = 24;
const noop: ScrollToNode = () => {};

/** Scroll focused input above keyboard. No-op outside KeyboardForm. */
export function useKeyboardFormScroll(): ScrollToNode {
  return useContext(KeyboardFormContext) ?? noop;
}

type FormProps = {
  children: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scrollStyle?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
  showsVerticalScrollIndicator?: boolean;
};

/**
 * Expo 56 edge-to-edge: Android window no longer resizes for the keyboard.
 * `behavior="padding"` on both platforms; focused field is measured and scrolled into view.
 */
export function KeyboardForm({
  children,
  contentContainerStyle,
  style,
  scrollStyle,
  keyboardVerticalOffset = 0,
  showsVerticalScrollIndicator = false,
}: FormProps) {
  const scrollRef = useRef<ScrollView>(null);
  const scrollY = useRef(0);
  const kbHeight = useRef(0);
  const kbTop = useRef(0);
  const focused = useRef<Measurable | null>(null);

  const ensureVisible = useCallback(() => {
    const node = focused.current;
    const scroll = scrollRef.current;
    if (!node || !scroll || kbHeight.current <= 0) return;
    node.measureInWindow((_x, fy, _w, fh) => {
      (scroll as unknown as Measurable).measureInWindow((_sx, sy, _sw, sh) => {
        const clip = kbTop.current > 0 ? Math.min(sy + sh, kbTop.current) : sy + sh;
        const overflow = fy + fh + EXTRA - clip;
        if (fy < sy + EXTRA) {
          scroll.scrollTo({
            y: Math.max(0, scrollY.current + (fy - sy - EXTRA)),
            animated: true,
          });
          return;
        }
        if (overflow > 0) {
          scroll.scrollTo({
            y: scrollY.current + overflow,
            animated: true,
          });
        }
      });
    });
  }, []);

  useEffect(() => {
    const showEvt = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvt = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvt, (e) => {
      kbHeight.current = e.endCoordinates.height;
      kbTop.current = e.endCoordinates.screenY;
      setTimeout(ensureVisible, 80);
    });
    const hide = Keyboard.addListener(hideEvt, () => {
      kbHeight.current = 0;
      kbTop.current = 0;
    });
    return () => {
      show.remove();
      hide.remove();
    };
  }, [ensureVisible]);

  const scrollToNode = useCallback<ScrollToNode>(
    (node) => {
      focused.current = node;
      if (kbHeight.current > 0) {
        requestAnimationFrame(ensureVisible);
      }
    },
    [ensureVisible],
  );

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollY.current = e.nativeEvent.contentOffset.y;
  }, []);

  return (
    <KeyboardFormContext.Provider value={scrollToNode}>
      <KeyboardAvoidingView
        style={[styles.fill, style]}
        behavior="padding"
        keyboardVerticalOffset={keyboardVerticalOffset}
        onLayout={() => {
          if (kbHeight.current > 0) ensureVisible();
        }}
      >
        <ScrollView
          ref={scrollRef}
          style={[styles.fill, scrollStyle]}
          contentContainerStyle={contentContainerStyle}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          onScroll={onScroll}
          scrollEventThrottle={16}
          onLayout={() => {
            if (kbHeight.current > 0) ensureVisible();
          }}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </KeyboardFormContext.Provider>
  );
}

type ShiftProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
};

/** Sheet/modal: lift the whole block above the keyboard. */
export function KeyboardShift({ children, style, keyboardVerticalOffset = 0 }: ShiftProps) {
  const [kb, setKb] = useState(0);
  useEffect(() => {
    const showEvt = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvt = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvt, (e) => setKb(e.endCoordinates.height));
    const hide = Keyboard.addListener(hideEvt, () => setKb(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={style}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      <View
        pointerEvents="box-none"
        style={[styles.fill, styles.sheetEnd, Platform.OS === 'android' && kb > 0 ? { marginBottom: kb } : null]}
      >
        {children}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  sheetEnd: { justifyContent: 'flex-end' },
});
