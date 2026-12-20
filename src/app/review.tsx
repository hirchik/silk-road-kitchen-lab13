import { useState } from 'react';
import { Image, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { CalendarDays, Plus } from 'lucide-react-native';
import { useBasket } from '../basket';
import { photos, Stepper } from '../food';
import { money } from '../menu';
import { canOrder, dateLabel, subtotal, total } from '../reservations';
import { c, s, Page, Tap, Action } from '../ui';

export default function Review() {
  const { slot, items, change, reserve, busy, clear } = useBasket();
  const [name, setName] = useState(''),
    [phone, setPhone] = useState(''),
    [error, setError] = useState('');
  const late = slot && !canOrder(slot, Date.now());
  const narrow = useWindowDimensions().width < 390;
  const edit = () => router.navigate('/book');
  async function submit() {
    setError('');
    try {
      const number = await reserve({ name, phone });
      if (router.canDismiss()) router.dismissAll();
      router.push({ pathname: '/confirmed', params: { number } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not confirm. Please retry.');
    }
  }
  const input = [
    s.body,
    {
      borderRadius: 12,
      paddingHorizontal: 14,
      minHeight: 53,
      backgroundColor: 'white',
      borderColor: '#B0BEB6',
      borderWidth: 1,
    },
  ];
  return (
    <Page title="Pre-order">
      {slot ? (
        <Tap label="Change time" onPress={edit} style={[s.panel, s.between]}>
          <CalendarDays color={c.teal} size={24} />
          <View style={s.flex}>
            <Text style={s.bold}>
              {dateLabel(slot.date)} at {slot.time}
            </Text>
            <Text style={s.muted}>
              {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'} in Tashkent
            </Text>
          </View>
          <Text style={s.link}>Edit</Text>
        </Tap>
      ) : (
        <Text style={s.body}>
          Choose a table to reserve your dishes. Pre-orders close two hours before your visit.
        </Text>
      )}
      <View style={{ gap: 14 }}>
        {items.map((line) => (
          <View key={line.item.id} style={s.between}>
            {!narrow && (
              <Image
                source={photos[line.item.id]}
                style={{ height: 58, width: 58, borderRadius: 12 }}
              />
            )}
            <View style={s.flex}>
              <Text style={s.bold}>{line.item.name}</Text>
              <Text style={s.muted}>{money(subtotal(line))}</Text>
            </View>
            <Stepper
              label={line.item.name}
              n={line.quantity}
              set={(v) => change(line.item.id, v - line.quantity)}
            />
          </View>
        ))}
        {late ? (
          <>
            <Text style={s.body}>
              Pre-orders close 2 hours before arrival. Edit your time or continue with a table only.
            </Text>
            {items.length > 0 && <Action secondary title="Remove dishes" onPress={clear} />}
          </>
        ) : (
          <Action title="Add dishes" secondary Icon={Plus} onPress={() => router.push('/choose')} />
        )}
        {items.length > 0 ? (
          <View style={[s.between, { paddingTop: 12, borderTopWidth: 1, borderColor: c.line }]}>
            <Text style={s.bold}>Total</Text>
            <Text style={[s.bold, { fontSize: 21 }]}>{money(total(items))}</Text>
          </View>
        ) : slot && !late ? (
          <Text style={s.muted}>Food is optional. You can also order at the table.</Text>
        ) : null}
      </View>
      {!slot ? (
        <Action title="Book a table" onPress={edit} />
      ) : (
        <>
          <View style={{ gap: 8 }}>
            <Text style={s.bold}>Guest name</Text>
            <TextInput
              value={name}
              accessibilityLabel="Guest name"
              onChangeText={(v) => {
                setName(v);
                setError('');
              }}
              style={input}
              placeholder="Your name"
              placeholderTextColor={c.muted}
              autoComplete="name"
              maxLength={80}
            />
            <Text style={[s.bold, { marginTop: 6 }]}>Phone number</Text>
            <TextInput
              value={phone}
              accessibilityLabel="Phone number"
              onChangeText={(v) => {
                setPhone(v);
                setError('');
              }}
              style={input}
              placeholder="+998 90 123 45 67"
              placeholderTextColor={c.muted}
              autoComplete="tel"
              keyboardType="phone-pad"
              maxLength={24}
            />
            <Text style={s.muted}>Demo booking. Details stay on this device.</Text>
          </View>
          {!!error && (
            <Text accessibilityRole="alert" style={[s.bold, { color: c.red }]}>
              {error}
            </Text>
          )}
          <Action
            title={busy ? 'Saving…' : 'Confirm booking'}
            disabled={busy || !!(late && items.length)}
            onPress={submit}
          />
        </>
      )}
    </Page>
  );
}
