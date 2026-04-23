import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius, shadow } from '../../theme/spacing';

const roles = [
  {
    id: 'victim',
    label: 'Victim / Civilian',
    icon: 'alert-circle',
    color: colors.primary,
    bg: '#FFF5F5',
    desc: 'Send SOS, track rescue, stay safe',
  },
  {
    id: 'volunteer',
    label: 'Volunteer / Rescuer',
    icon: 'people',
    color: colors.secondary,
    bg: '#F0F4FF',
    desc: 'Accept tasks, update rescue status',
  },
  {
    id: 'admin',
    label: 'NGO / Admin',
    icon: 'analytics',
    color: '#7B1FA2',
    bg: '#F9F0FF',
    desc: 'Monitor incidents, assign teams',
  },
];

const RoleSelectionScreen = ({ navigation }) => {
  const { updateUser } = useAuth();
  const insets = useSafeAreaInsets();

  const selectRole = (role) => {
    updateUser({ role: role.id });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.heading}>Select Your Role</Text>
      <Text style={styles.subheading}>Choose how you'll use ReliefAI</Text>

      {roles.map((role) => (
        <TouchableOpacity
          key={role.id}
          style={[styles.card, { backgroundColor: role.bg }, shadow.md]}
          onPress={() => selectRole(role)}
          activeOpacity={0.85}
        >
          <View style={[styles.iconCircle, { backgroundColor: role.color }]}>
            <Ionicons name={role.icon} size={28} color="#fff" />
          </View>
          <View style={styles.info}>
            <Text style={[styles.label, { color: role.color }]}>{role.label}</Text>
            <Text style={styles.desc}>{role.desc}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={role.color} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  heading: { ...typography.h1, color: colors.textPrimary, marginBottom: 4 },
  subheading: { ...typography.body1, color: colors.textSecondary, marginBottom: spacing.xl },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1 },
  label: { ...typography.subtitle1 },
  desc: { ...typography.body2, color: colors.textSecondary, marginTop: 2 },
});

export default RoleSelectionScreen;
