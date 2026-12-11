import React, { forwardRef, useRef } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../../theme';
import { useKeyboardFormScroll } from './KeyboardForm';

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === 'function') ref(node);
      else (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  prefix?: string;
  suffix?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, containerStyle, prefix, suffix, style, onFocus, ...props }, ref) => {
    const innerRef = useRef<TextInput>(null);
    const scrollToNode = useKeyboardFormScroll();
    return (
      <View style={[styles.container, containerStyle]}>
        {label && <Text style={styles.label}>{label}</Text>}
        <View style={[styles.inputRow, error && styles.inputError]}>
          {prefix && <Text style={styles.prefix}>{prefix}</Text>}
          <TextInput
            ref={mergeRefs(innerRef, ref)}
            style={[styles.input, style]}
            placeholderTextColor={COLORS.textMuted}
            {...props}
            onFocus={(e) => {
              scrollToNode(innerRef.current);
              onFocus?.(e);
            }}
          />
          {suffix && <Text style={styles.suffix}>{suffix}</Text>}
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.md,
    fontSize: FONTS.md,
    color: COLORS.text,
  },
  prefix: {
    fontSize: FONTS.md,
    color: COLORS.textSecondary,
    marginRight: SPACING.xs,
  },
  suffix: {
    fontSize: FONTS.md,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  errorText: {
    fontSize: FONTS.sm,
    color: COLORS.danger,
    marginTop: 4,
  },
});
