import { type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type TextStyle,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, type LucideIcon } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const c = {
  ink: '#17352F',
  teal: '#006758',
  mint: '#E2F1E9',
  paper: '#FBF9F4',
  line: '#E4E3D9',
  muted: '#53665F',
  gold: '#E9B964',
  red: '#A23724',
};
export const s = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  body: { fontFamily: 'DM', fontSize: 16, lineHeight: 23, color: c.ink },
  bold: { fontFamily: 'Bold', color: c.ink, fontSize: 16 },
  muted: { fontFamily: 'DM', color: c.muted, fontSize: 15, lineHeight: 22 },
  title: { fontFamily: 'Display', color: c.ink, fontSize: 34, letterSpacing: -1 },
  h2: { fontFamily: 'Display', color: c.ink, fontSize: 25, letterSpacing: -0.7 },
  panel: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: c.line,
    borderRadius: 20,
    padding: 18,
    gap: 14,
  },
  wrap: { width: '100%', maxWidth: 1260, alignSelf: 'center', paddingHorizontal: 20 },
  round: {
    width: 46,
    height: 46,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: c.line,
  },
  link: { fontFamily: 'Bold', color: c.teal, fontSize: 16 },
});
export function useWide() {
  return useWindowDimensions().width >= 850;
}

type TapProps = {
  onPress: () => void;
  label: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  selected?: boolean;
};
export function Tap({ onPress, label, children, style, disabled, selected }: TapProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      accessibilityState={{ disabled, selected }}
      onPress={onPress}
      style={({ pressed }) => [style, { opacity: disabled ? 0.46 : pressed ? 0.7 : 1 }]}
    >
      {children}
    </Pressable>
  );
}
type ActionProps = {
  title: string;
  onPress: () => void;
  Icon?: LucideIcon;
  secondary?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: TextStyle;
};
export function Action({
  title,
  onPress,
  Icon,
  secondary,
  style,
  textStyle,
  disabled,
}: ActionProps) {
  const color = secondary ? c.teal : 'white';
  return (
    <Tap
      disabled={disabled}
      label={title}
      onPress={onPress}
      style={[
        s.row,
        {
          justifyContent: 'center',
          minHeight: 56,
          borderRadius: 16,
          paddingHorizontal: 13,
          paddingVertical: 10,
          backgroundColor: secondary ? 'white' : c.teal,
          borderWidth: 1,
          borderColor: secondary ? c.line : 'transparent',
        },
        style,
      ]}
    >
      {Icon && <Icon color={textStyle?.color ?? color} size={21} />}
      <Text
        style={[s.bold, { color, fontSize: 18, textAlign: 'center', flexShrink: 1 }, textStyle]}
      >
        {title}
      </Text>
    </Tap>
  );
}
export function back() {
  router.canGoBack() ? router.back() : router.replace('/');
}
export function Page({
  children,
  title,
  onBack = back,
  narrow = true,
  footer,
}: {
  footer?: ReactNode;
  children: ReactNode;
  title: string;
  onBack?: () => void;
  narrow?: boolean;
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.paper }}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingVertical: 18 }}
      >
        <View style={[s.wrap, { maxWidth: narrow ? 650 : 1260, gap: 20, paddingBottom: 30 }]}>
          <View style={s.row}>
            <Tap label="Back" onPress={onBack} style={s.round}>
              <ArrowLeft color={c.ink} />
            </Tap>
            <Text accessibilityRole="header" style={[s.title, { flex: 1, fontSize: 29 }]}>
              {title}
            </Text>
          </View>
          {children}
        </View>
      </ScrollView>
      {footer}
    </SafeAreaView>
  );
}
