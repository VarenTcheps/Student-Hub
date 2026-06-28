import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Layout = {
  window: { width, height },
  isSmallDevice: width < 375,
  isLargeDevice: width >= 768,
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  statusBarHeight: Platform.OS === 'ios' ? 44 : 24,
  bottomTabHeight: Platform.OS === 'ios' ? 88 : 64,
  headerHeight: Platform.OS === 'ios' ? 44 : 56,
  cardBorderRadius: 16,
  buttonBorderRadius: 12,
  inputBorderRadius: 12,
  modalBorderRadius: 20,
  avatarBorderRadius: 999,
  padding: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  fontSize: { xs: 11, sm: 13, md: 15, lg: 17, xl: 20, xxl: 24, title: 28, hero: 34 },
  iconSize: { sm: 16, md: 20, lg: 24, xl: 28, xxl: 32 },
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 },
};
