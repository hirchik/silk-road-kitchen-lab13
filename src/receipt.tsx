import { Text, View } from 'react-native';
import { CalendarDays, Users, Utensils } from 'lucide-react-native';
import { c, s } from './ui';
import { dateLabel, subtotal, type Booking } from './reservations';
import { money } from './menu';

export function Receipt({ booking: b }: { booking: Booking }) {
  const order = b.preOrder;
  return (
    <View style={{ gap: 14 }}>
      <View style={s.between}>
        <Text selectable style={[s.bold, { fontSize: 19 }]}>
          {b.number}
        </Text>
        <Text style={[s.bold, { color: b.status === 'cancelled' ? c.red : c.teal, fontSize: 15 }]}>
          {b.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
        </Text>
      </View>
      <View style={s.row}>
        <CalendarDays size={19} color={c.teal} />
        <Text style={s.body}>
          {dateLabel(b.date)} at {b.time}
        </Text>
      </View>
      <View style={s.row}>
        <Users size={19} color={c.teal} />
        <Text style={s.body}>
          {b.guests} {b.guests === 1 ? 'guest' : 'guests'} · Table {b.table.number}
        </Text>
      </View>
      {order ? (
        <View style={{ gap: 10, borderTopWidth: 1, borderColor: c.line, paddingTop: 12 }}>
          {order.items.map((line) => (
            <View key={line.item.id} style={s.between}>
              <Text style={[s.body, s.flex]}>
                {line.quantity} × {line.item.name}
              </Text>
              <Text style={s.body}>{money(subtotal(line))}</Text>
            </View>
          ))}
          <View style={s.between}>
            <Text style={s.bold}>Total</Text>
            <Text style={s.bold}>{money(order.amountUZS)}</Text>
          </View>
        </View>
      ) : (
        <View style={s.row}>
          <Utensils size={19} color={c.teal} />
          <Text style={s.body}>Table only</Text>
        </View>
      )}
    </View>
  );
}
