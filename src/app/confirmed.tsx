import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { CircleCheck } from 'lucide-react-native';
import { useBasket } from '../basket';
import { Action, Page, s, c } from '../ui';
import { Receipt } from '../receipt';

export default function Confirmed() {
  const { number } = useLocalSearchParams();
  const booking = useBasket().bookings.find((b) => b.number === number);
  const open = () => router.dismissTo('/bookings');
  return (
    <Page title={booking?.status === 'cancelled' ? 'Cancelled' : 'Booking confirmed'} onBack={open}>
      {booking?.status === 'confirmed' && (
        <View style={{ alignItems: 'center', gap: 16, paddingVertical: 14 }}>
          <CircleCheck color={c.teal} size={62} strokeWidth={1.5} />
          <Text style={[s.body, { textAlign: 'center' }]}>
            Thank you, {booking.customer.name}. Your reference and visit details are saved in My
            bookings.
          </Text>
        </View>
      )}
      {booking && (
        <View style={s.panel}>
          <Receipt booking={booking} />
        </View>
      )}
      <Action title="My bookings" onPress={open} />
    </Page>
  );
}
