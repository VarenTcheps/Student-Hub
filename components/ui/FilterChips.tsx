import React, { useCallback } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

interface ChipOption {
  label: string;
  value: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

interface FilterChipsProps {
  options: ChipOption[];
  selected: string | string[];
  onSelect: (value: string) => void;
  multiple?: boolean;
  style?: ViewStyle;
}

const FilterChips: React.FC<FilterChipsProps> = ({
  options,
  selected,
  onSelect,
  multiple = false,
  style,
}) => {
  const { colors } = useTheme();

  const isSelected = useCallback(
    (value: string): boolean => {
      if (multiple && Array.isArray(selected)) {
        return selected.includes(value);
      }
      return selected === value;
    },
    [selected, multiple]
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.container, style]}
    >
      {options.map((option) => {
        const selected_ = isSelected(option.value);
        return (
          <TouchableOpacity
            key={option.value}
            onPress={() => onSelect(option.value)}
            activeOpacity={0.7}
            style={[
              styles.chip,
              {
                backgroundColor: selected_ ? colors.primaryLight : colors.surfaceSecondary,
                borderColor: selected_ ? colors.primary : colors.border,
                borderWidth: 1.5,
              },
            ]}
          >
            {option.icon && (
              <Ionicons
                name={option.icon}
                size={16}
                color={selected_ ? colors.primary : colors.textSecondary}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              style={[
                styles.chipLabel,
                {
                  color: selected_ ? colors.primary : colors.textSecondary,
                  fontWeight: selected_ ? '600' : '500',
                },
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: Layout.spacing.sm,
    gap: Layout.spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  chipLabel: {
    fontSize: Layout.fontSize.sm,
  },
});

export default React.memo(FilterChips);
