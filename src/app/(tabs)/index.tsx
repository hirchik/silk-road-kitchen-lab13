import { Picks } from '../../food';
import { Image, ScrollView, Text, View, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CalendarDays, Clock3, MapPin } from 'lucide-react-native';
import { Action, c, s, useWide } from '../../ui';

export default function Home() {
  const wide = useWide(),
    { width } = useWindowDimensions();
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
      <View style={[s.wrap, { paddingTop: wide ? 26 : 4 }]}>
        <View style={{ overflow: 'hidden', borderRadius: wide ? 28 : 24, backgroundColor: c.ink }}>
          <Image
            source={require('../../../assets/dining.jpg')}
            style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
            resizeMode="cover"
            accessibilityLabel="Our dining room in Tashkent"
          />
          <LinearGradient
            colors={
              wide
                ? ['rgba(5,29,24,.95)', 'rgba(5,28,22,.66)', 'transparent']
                : ['transparent', 'rgba(8,25,20,.5)', 'rgba(5,28,21,.95)']
            }
            locations={wide ? [0, 0.34, 0.78] : [0, 0.38, 1]}
            start={{ x: 0, y: 0 }}
            end={wide ? { x: 1, y: 0.1 } : { x: 0, y: 1 }}
            style={{
              minHeight: wide ? 412 : 390,
              padding: wide ? 48 : 20,
              justifyContent: wide ? 'center' : 'flex-end',
              alignItems: 'flex-start',
            }}
          >
            <View style={[s.row, { gap: 6 }]}>
              <MapPin size={17} color="#FFCF83" />
              <Text style={[s.bold, { color: '#FFDC9B', fontSize: 12, letterSpacing: 1.8 }]}>
                TASHKENT, UZBEKISTAN
              </Text>
            </View>
            <Text
              accessibilityRole="header"
              style={{
                fontFamily: 'Display',
                fontSize: wide ? 72 : 47,
                lineHeight: wide ? 76 : 49,
                letterSpacing: -1.7,
                color: 'white',
                marginVertical: 14,
              }}
            >
              {'Silk Road\nKitchen'}
            </Text>
            <View style={s.row}>
              <Clock3 size={18} color="white" />
              <Text style={[s.body, { color: 'white' }]}>Open daily 11:00 – 23:00</Text>
            </View>
            <View
              style={{
                marginTop: wide ? 28 : 24,
                flexDirection: width < 380 ? 'column' : 'row',
                gap: 10,
                width: wide ? 402 : '100%',
              }}
            >
              <Action
                title="Book a table"
                Icon={wide ? CalendarDays : undefined}
                style={{ flexGrow: 1, backgroundColor: '#FFD38D', paddingHorizontal: 7 }}
                textStyle={{ color: '#20362D' }}
                onPress={() => router.push('/book')}
              />
              <Action
                title="View menu"
                style={{
                  flexGrow: 1,
                  backgroundColor: 'rgba(12,35,30,.56)',
                  borderColor: '#FFFFFFA0',
                  paddingHorizontal: 7,
                }}
                onPress={() => router.navigate('/menu')}
              />
            </View>
          </LinearGradient>
        </View>
        <Picks />
      </View>
    </ScrollView>
  );
}
