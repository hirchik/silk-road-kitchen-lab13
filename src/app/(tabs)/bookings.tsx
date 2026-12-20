import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { CalendarDays, CalendarPlus } from 'lucide-react-native';
import { useBasket } from '../../basket';
import { Action, c, s, Tap } from '../../ui';
import { arrival } from '../../reservations';
import { Receipt } from '../../receipt';

export default function Bookings() {
  const { bookings, cancelVisit, busy, storageError, reload } = useBasket();
  const [history, setHistory] = useState(false);
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now);
  useFocusEffect(
    useCallback(() => {
      setNow(Date.now());
      const timer = setInterval(() => setNow(Date.now()), 30000);
      return () => {
        clearInterval(timer);
        setPending('');
        setError('');
      };
    }, []),
  );
  const visits = bookings
    .filter((b) => history === (b.status === 'cancelled' || arrival(b) <= now))
    .sort((a, b) => (arrival(a) - arrival(b)) * (history ? -1 : 1));
  async function confirmCancel() {
    try {
      await cancelVisit(pending);
      setPending('');
      setHistory(true);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not cancel. Please retry.');
    }
  }
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={[s.wrap, { maxWidth: 650, gap: 20, paddingTop: 22 }]}>
        <Text style={s.title}>My bookings</Text>
        <View
          style={{ flexDirection: 'row', borderRadius: 17, padding: 4, backgroundColor: '#EBEBE4' }}
        >
          {['Upcoming', 'History'].map((title, i) => {
            const active = history === (i === 1);
            return (
              <Tap
                key={title}
                label={title}
                selected={active}
                onPress={() => {
                  setHistory(i === 1);
                  setPending('');
                  setError('');
                }}
                style={{
                  flex: 1,
                  minHeight: 46,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: active ? 'white' : 'transparent',
                  borderRadius: 14,
                }}
              >
                <Text style={[s.bold, { color: active ? c.teal : c.muted }]}>{title}</Text>
              </Tap>
            );
          })}
        </View>
        {storageError ? (
          <>
            <Text accessibilityRole="alert" style={s.body}>
              Could not read saved bookings.
            </Text>
            <Action title="Try again" onPress={reload} />
          </>
        ) : (
          !visits.length && (
            <View style={{ gap: 14, alignItems: 'center', paddingVertical: 38 }}>
              <View style={{ backgroundColor: c.mint, borderRadius: 44, padding: 22 }}>
                <CalendarDays size={38} color={c.teal} />
              </View>
              <Text style={s.h2}>{history ? 'No past visits' : 'No upcoming visits'}</Text>
              <Text style={[s.muted, { textAlign: 'center', maxWidth: 330 }]}>
                {history
                  ? 'Past and cancelled bookings will appear here.'
                  : 'Book a table to see your confirmation number and pre-order here.'}
              </Text>
            </View>
          )
        )}
        {visits.map((b) => (
          <View key={b.number} style={s.panel}>
            <Receipt booking={b} />
            {!history &&
              (pending === b.number ? (
                <View style={{ gap: 10 }}>
                  <Text style={s.bold}>
                    Cancel this booking{b.preOrder ? ' and pre-order' : ''}?
                  </Text>
                  <Text style={s.muted}>This will release your table.</Text>
                  {!!error && (
                    <Text accessibilityRole="alert" style={[s.body, { color: c.red }]}>
                      {error}
                    </Text>
                  )}
                  <Action
                    title="Keep booking"
                    disabled={busy}
                    onPress={() => {
                      setPending('');
                      setError('');
                    }}
                  />
                  <Action
                    title="Yes, cancel"
                    disabled={busy}
                    secondary
                    textStyle={{ color: c.red }}
                    onPress={confirmCancel}
                  />
                </View>
              ) : (
                <Action
                  title="Cancel booking"
                  secondary
                  textStyle={{ color: c.red }}
                  onPress={() => {
                    setPending(b.number);
                    setError('');
                  }}
                />
              ))}
          </View>
        ))}
        <Action title="New booking" Icon={CalendarPlus} onPress={() => router.push('/book')} />
      </View>
    </ScrollView>
  );
}
