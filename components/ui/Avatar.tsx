import React, { useState } from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Layout } from '../../constants/layout';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  source?: string;
  size?: AvatarSize;
  name?: string;
  online?: boolean;
  style?: ViewStyle;
}

const getSizeValue = (size: AvatarSize): number => {
  switch (size) {
    case 'sm':
      return 32;
    case 'md':
      return 44;
    case 'lg':
      return 64;
    case 'xl':
      return 96;
  }
};

const getInitials = (name?: string): string => {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const Avatar: React.FC<AvatarProps> = ({
  source,
  size = 'md',
  name,
  online = false,
  style,
}) => {
  const { colors } = useTheme();
  const [hasError, setHasError] = useState(false);
  const dimension = getSizeValue(size);
  const initials = getInitials(name);

  const showImage = source && !hasError;

  const containerStyle: ViewStyle = {
    width: dimension,
    height: dimension,
    borderRadius: dimension / 2,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
  };

  const onlineDotSize = size === 'sm' ? 8 : size === 'md' ? 10 : size === 'lg' ? 14 : 18;

  return (
    <View style={[styles.wrapper, style]}>
      <View style={containerStyle}>
        {showImage ? (
          <Image
            source={{ uri: source }}
            style={{ width: dimension, height: dimension }}
            onError={() => setHasError(true)}
          />
        ) : (
          <Text
            style={{
              fontSize: dimension * 0.38,
              fontWeight: '600',
              color: colors.primary,
            }}
          >
            {initials}
          </Text>
        )}
      </View>
      {online && (
        <View
          style={[
            styles.onlineDot,
            {
              width: onlineDotSize,
              height: onlineDotSize,
              borderRadius: onlineDotSize / 2,
              backgroundColor: colors.success,
              borderWidth: 2,
              borderColor: colors.surface,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  onlineDot: {
    position: 'absolute',
  },
});

export default React.memo(Avatar);
