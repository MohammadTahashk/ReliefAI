import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

/**
 * Reusable screen header with optional back button and right action
 */
const Header = ({ title, subtitle, onBack, rightAction, rightIcon, dark = false }) => {
  const insets = useSafeAreaInsets();
  const bg = dark ? colors.primary : colors.surface;
  const textColor = dark ? '#fff' : colors.textPrimary;
  const iconColor = dark ? '#fff' : colors.textPrimary;

  return (
    <View style={[styles.container, { backgroundColor: bg, paddingTop: insets.top + 8 }]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} backgroundColor={bg} />
      <View style={styles.row}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="arrow-back" size={24} color={iconColor} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}

        <View style={styles.titleWrap}>
          <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>{title}</Text>
          {subtitle && <Text style={[styles.subtitle, { color: dark ? 'rgba(255,255,255,0.75)' : colors.textSecondary }]}>{subtitle}</Text>}
        </View>

        {rightAction ? (
          <TouchableOpacity onPress={rightAction} style={styles.rightBtn}>
            <Ionicons name={rightIcon || 'ellipsis-vertical'} size={22} color={iconColor} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: { padding: 4 },
  rightBtn: { padding: 4 },
  placeholder: { width: 32 },
  titleWrap: { flex: 1, alignItems: 'center' },
  title: { ...typography.h4 },
  subtitle: { ...typography.caption, marginTop: 1 },
});

export default Header;
