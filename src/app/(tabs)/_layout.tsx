import { Bag } from '../../food';
import { Text, View, useWindowDimensions } from 'react-native';
import { router, usePathname } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { CalendarDays, House, Utensils } from 'lucide-react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { c, s, Tap, useWide } from '../../ui';

const tabs = [
  { title: 'Home', href: '/', Icon: House },
  { title: 'Menu', href: '/menu', Icon: Utensils },
  { title: 'My bookings', href: '/bookings', Icon: CalendarDays },
] as const;
function Navigation() {
  const wide = useWide(),
    path = usePathname();
  return (
    <View
      style={[
        s.row,
        {
          gap: wide ? 30 : 0,
          backgroundColor: c.paper,
          borderColor: c.line,
          borderTopWidth: wide ? 0 : 1,
        },
      ]}
    >
      {tabs.map(({ title, href, Icon }) => {
        const active = path === href,
          color = active ? c.teal : c.muted;
        return (
          <Tap
            key={title}
            label={title}
            selected={active}
            onPress={() => router.navigate(href)}
            style={{
              flex: wide ? undefined : 1,
              minHeight: wide ? 78 : 67,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: wide ? 'row' : 'column',
              gap: wide ? 8 : 4,
              borderBottomWidth: wide ? 3 : 0,
              borderBottomColor: active ? c.teal : 'transparent',
            }}
          >
            <View
              style={{
                paddingHorizontal: wide ? 0 : 15,
                paddingVertical: 3,
                borderRadius: 15,
                backgroundColor: !wide && active ? c.mint : 'transparent',
              }}
            >
              <Icon size={wide ? 19 : 22} strokeWidth={active ? 2.4 : 1.8} color={color} />
            </View>
            <Text style={[s.bold, { color, fontSize: wide ? 16 : 13 }]}>{title}</Text>
          </Tap>
        );
      })}
    </View>
  );
}
function Brand() {
  const small = useWindowDimensions().width < 375;
  return (
    <Tap label="Silk Road Kitchen" onPress={() => router.navigate('/')} style={[s.row, { gap: 9 }]}>
      <Svg width={38} height={38} viewBox="0 0 48 48">
        {Array.from({ length: 8 }, (_, i) => (
          <Path
            key={i}
            d="M24 1 Q36 11 24 19 Q12 11 24 1"
            fill={c.teal}
            transform={'rotate(' + i * 45 + ' 24 24)'}
          />
        ))}
        <Circle cx={24} cy={24} r={4} fill="#CB8A31" />
      </Svg>
      <Text style={[s.h2, { fontSize: small ? 17 : 22 }]}>Silk Road Kitchen</Text>
    </Tap>
  );
}
export default function TabLayout() {
  const wide = useWide();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.paper }}>
      <View style={{ borderBottomWidth: wide ? 1 : 0, borderColor: c.line }}>
        <View style={[s.wrap, s.between, { minHeight: wide ? 78 : 68 }]}>
          <Brand />
          {wide && <Navigation />}
          <Bag />
        </View>
      </View>
      <Tabs
        tabBar={() => null}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: c.paper } }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
        <Tabs.Screen name="bookings" options={{ title: 'My bookings' }} />
      </Tabs>
      {!wide && <Navigation />}
    </SafeAreaView>
  );
}
