import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getStatusMeta } from '../utils/helpers';
import { typography } from '../theme/typography';
import { radius, spacing } from '../theme/spacing';

const StatusBadge = ({ status, size = 'md' }) => {
  const meta = getStatusMeta(status);
  const sm = size === 'sm';
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }, sm && styles.small]}>
      <Ionicons name={meta.icon} size={sm ? 9 : 11} color={meta.color} />
      <Text style={[styles.label, { color: meta.color }, sm && styles.labelSm]}>{meta.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.sm, paddingVertical: 3,
    borderRadius: radius.full, gap: 3, alignSelf: 'flex-start',
  },
  small: { paddingHorizontal: 5, paddingVertical: 2 },
  label: { ...typography.overline, fontSize: 10 },
  labelSm: { fontSize: 9 },
});

export default StatusBadge;
