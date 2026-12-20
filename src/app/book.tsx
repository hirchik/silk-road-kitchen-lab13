import { Text, View, ScrollView } from 'react-native';
import { useEffect, useState, useRef } from 'react';
import { router } from 'expo-router';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  Users,
} from 'lucide-react-native';
import { Stepper } from '../food';
import { Action, Page, s, Tap, c } from '../ui';
import {
  alternatives,
  arrival,
  canOrder,
  dateLabel,
  days,
  findFreeTable,
  times,
} from '../reservations';
import { useBasket } from '../basket';

export default function Book() {
  const { slot, setSlot, bookings, count } = useBasket();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(id);
  }, []);
  const strip = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const dates = days(now);
  const [guests, setGuests] = useState(slot?.guests ?? 2);
  const [date, setDate] = useState(slot?.date ?? dates[1]);
  const [time, setTime] = useState(slot?.time ?? '19:00');
  const [period, setPeriod] = useState(time < '16:00' ? 'Lunch' : 'Dinner');
  const choice = { date, time, guests };
  const table = findFreeTable(choice, bookings, now);
  const late = !canOrder(choice, now);
  const options = alternatives(choice, bookings, now);
  function select(value: string) {
    setTime(value);
    setPeriod(value < '16:00' ? 'Lunch' : 'Dinner');
  }
  function choosePeriod(value: string) {
    setPeriod(value);
    setTime(value === 'Lunch' ? '12:30' : '19:00');
  }
  function timeButton(t: string) {
    const active = t === time;
    const past = arrival({ ...choice, time: t }) <= now;
    return (
      <Tap
        key={t}
        label={t}
        disabled={past}
        selected={active}
        onPress={() => select(t)}
        style={{
          minHeight: 48,
          borderRadius: 13,
          width: '23%',
          backgroundColor: active ? c.teal : 'white',
          borderWidth: 1,
          borderColor: active ? c.teal : c.line,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={[
            s.bold,
            { color: active ? 'white' : c.ink, textDecorationLine: past ? 'line-through' : 'none' },
          ]}
        >
          {t}
        </Text>
      </Tap>
    );
  }
  return (
    <Page title="Book a table">
      <View style={s.between}>
        <View style={s.row}>
          <Users color={c.teal} size={20} />
          <Text style={s.bold}>Guests</Text>
        </View>
        <Stepper min={1} max={8} n={guests} set={setGuests} label="guests" />
      </View>
      <View style={{ gap: 12 }}>
        <View style={s.between}>
          <View style={s.row}>
            <CalendarDays color={c.teal} size={20} />
            <Text style={s.bold}>Date</Text>
          </View>
          <View style={s.row}>
            <Tap
              label="Earlier dates"
              style={s.round}
              onPress={() => strip.current?.scrollTo({ x: 0 })}
            >
              <ChevronLeft size={20} color={c.teal} />
            </Tap>
            <Tap label="Later dates" style={s.round} onPress={() => strip.current?.scrollToEnd()}>
              <ChevronRight size={20} color={c.teal} />
            </Tap>
          </View>
        </View>
        <ScrollView
          ref={strip}
          horizontal
          contentOffset={{ x: Math.max(0, dates.indexOf(date) - 2) * 73, y: 0 }}
          showsHorizontalScrollIndicator={true}
          contentContainerStyle={{ gap: 8 }}
        >
          {dates.map((day, i) => {
            const [weekday, no, month] = dateLabel(day).split(' '),
              active = day === date;
            return (
              <Tap
                key={day}
                label={dateLabel(day)}
                selected={active}
                onPress={() => setDate(day)}
                style={{
                  alignItems: 'center',
                  paddingVertical: 11,
                  minWidth: 65,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: active ? c.teal : c.line,
                  backgroundColor: active ? c.teal : 'white',
                }}
              >
                <Text style={[s.bold, { fontSize: 14, color: active ? 'white' : c.muted }]}>
                  {i === 0 ? 'Today' : weekday}
                </Text>
                <Text style={[s.h2, { color: active ? 'white' : c.ink }]}>{no}</Text>
                <Text style={[s.muted, { fontSize: 14, color: active ? 'white' : c.muted }]}>
                  {month}
                </Text>
              </Tap>
            );
          })}
        </ScrollView>
      </View>
      <View style={{ gap: 12 }}>
        <View style={s.row}>
          <Clock3 color={c.teal} size={20} />
          <Text style={s.bold}>Time in Tashkent</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            gap: 4,
            padding: 4,
            backgroundColor: '#EBEBE4',
            borderRadius: 16,
          }}
        >
          {['Lunch', 'Dinner'].map((p) => (
            <Tap
              key={p}
              label={p}
              selected={period === p}
              onPress={() => choosePeriod(p)}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 44,
                borderRadius: 13,
                backgroundColor: p === period ? 'white' : 'transparent',
              }}
            >
              <Text style={[s.bold, { color: p === period ? c.teal : c.muted }]}>{p}</Text>
            </Tap>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: '2.6%', rowGap: 9 }}>
          {times.filter((t) => t < '16:00' === (period === 'Lunch')).map(timeButton)}
        </View>
      </View>
      {table ? (
        <View style={{ gap: 6 }}>
          <View style={s.row}>
            <CircleCheck size={20} color={c.teal} />
            <Text style={s.link}>Table available for {guests}</Text>
          </View>
          <Text style={s.muted}>
            {late
              ? 'Table only. Choose a later time to pre-order food.'
              : 'Pre-order at least 2 hours before your visit.'}
          </Text>
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          <Text accessibilityRole="alert" style={s.bold}>
            {options.length
              ? 'Unavailable. Try another time.'
              : 'No times left. Please choose another day.'}
          </Text>
          <View style={[s.row, { gap: 6 }]}>
            {options.map((t) => (
              <Tap
                label={'Try ' + t}
                onPress={() => select(t)}
                key={t}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 48,
                  backgroundColor: c.mint,
                  borderRadius: 12,
                }}
              >
                <Text style={s.link}>{t}</Text>
              </Tap>
            ))}
          </View>
        </View>
      )}
      <Action
        title="Continue"
        disabled={!table || (late && count > 0)}
        onPress={() => {
          setSlot(choice);
          router.navigate('/review');
        }}
      />
    </Page>
  );
}
