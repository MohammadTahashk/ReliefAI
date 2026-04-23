import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const EmptyState = ({ icon = 'document-outline', title = 'Nothing here', message = '', action }) => (
  <View style={styles.container}>
    <Ionicons name={icon} size={56} color={colors.textLight} />
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    {action}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  title: {
    ...typography.h4,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  message: {
    ...typography.body2,
    color: colors.textLight,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

export default EmptyState;
