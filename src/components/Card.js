import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { radius, shadow, spacing } from '../theme/spacing';

const Card = ({ children, style, elevated = true, padding = true }) => (
  <View style={[styles.card, elevated && shadow.sm, padding && styles.padding, style]}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  padding: { padding: spacing.md },
});

export default Card;
