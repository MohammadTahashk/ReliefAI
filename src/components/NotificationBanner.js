import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { radius, spacing } from '../theme/spacing';

/**
 * Animated notification banner that slides in from top
 * type: 'success' | 'error' | 'info' | 'warning'
 */
const NotificationBanner = ({ message, type = 'info', visible }) => {
  const slideAnim = useRef(new Animated.Value(-100)).current;

  const typeConfig = {
    success: { bg: colors.success, icon: 'checkmark-circle' },
    error: { bg: colors.error, icon: 'alert-circle' },
    info: { bg: colors.secondary, icon: 'information-circle' },
    warning: { bg: colors.warning, icon: 'warning' },
  };

  const config = typeConfig[type] || typeConfig.info;

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }).start();
    } else {
      Animated.timing(slideAnim, { toValue: -100, duration: 300, useNativeDriver: true }).start();
    }
  }, [visible]);

  return (
    <Animated.View
      style={[styles.banner, { backgroundColor: config.bg, transform: [{ translateY: slideAnim }] }]}
    >
      <Ionicons name={config.icon} size={20} color="#fff" />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: 10,
    zIndex: 999,
    borderBottomLeftRadius: radius.md,
    borderBottomRightRadius: radius.md,
  },
  text: {
    ...typography.body2,
    color: '#fff',
    flex: 1,
  },
});

export default NotificationBanner;
