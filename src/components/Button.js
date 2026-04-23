import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { radius } from '../theme/spacing';

const Button = ({
  title, onPress, variant = 'primary', size = 'md',
  loading = false, disabled = false, icon = null,
  style, textStyle, fullWidth = true,
}) => {
  const btnStyle = [
    styles.base, styles[variant], styles[`size_${size}`],
    fullWidth && styles.fullWidth,
    (disabled || loading) && styles.disabled,
    style,
  ];
  const txtStyle = [styles.text, styles[`text_${variant}`], styles[`textSize_${size}`], textStyle];

  return (
    <TouchableOpacity style={btnStyle} onPress={onPress} disabled={disabled || loading} activeOpacity={0.75}>
      {loading
        ? <ActivityIndicator size="small" color={variant === 'outline' || variant === 'ghost' ? colors.primary : '#fff'} />
        : <View style={styles.row}>
            {icon && <View style={styles.iconWrap}>{icon}</View>}
            <Text style={txtStyle}>{title}</Text>
          </View>
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  fullWidth: { width: '100%' },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: { marginRight: 6 },

  primary:   { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  outline:   { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
  ghost:     { backgroundColor: 'transparent' },
  danger:    { backgroundColor: colors.error },

  size_sm: { paddingVertical: 7,  paddingHorizontal: 14 },
  size_md: { paddingVertical: 11, paddingHorizontal: 20 },
  size_lg: { paddingVertical: 14, paddingHorizontal: 28 },

  text:           { ...typography.button },
  text_primary:   { color: '#fff' },
  text_secondary: { color: '#fff' },
  text_outline:   { color: colors.primary },
  text_ghost:     { color: colors.primary },
  text_danger:    { color: '#fff' },

  textSize_sm: { fontSize: 12 },
  textSize_md: { fontSize: 14 },
  textSize_lg: { fontSize: 15 },

  disabled: { opacity: 0.5 },
});

export default Button;
