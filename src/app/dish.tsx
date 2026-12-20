import { Image, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Clock3 } from 'lucide-react-native';
import { Action, Page, back, c, s } from '../ui';
import { Stepper, photos } from '../food';
import { dishes, money } from '../menu';
import { useBasket } from '../basket';

export default function Dish() {
  const { id } = useLocalSearchParams(),
    { change, portions } = useBasket();
  const dish = dishes.find((d) => d.id === id);
  const [n, set] = useState(1);
  if (!dish)
    return (
      <Page title="Dish details">
        <Text style={s.body}>Dish unavailable.</Text>
      </Page>
    );
  const limit = 99 - (portions[dish.id] || 0);
  return (
    <Page title="Dish details">
      <View style={{ width: '100%', aspectRatio: 1.38 }}>
        <Image
          source={photos[dish.id]}
          style={{ width: '100%', height: '100%', borderRadius: 22 }}
        />
      </View>
      <View style={{ gap: 10 }}>
        <Text style={s.title}>{dish.name}</Text>
        <View style={s.between}>
          <Text style={[s.link, { fontSize: 20 }]}>{money(dish.priceUZS)}</Text>
          <View style={s.row}>
            <Clock3 size={18} color={c.muted} />
            <Text style={s.muted}>{dish.prepMinutes} min</Text>
          </View>
        </View>
      </View>
      <Text style={s.body}>{dish.description}</Text>
      <View style={s.between}>
        <Text style={s.bold}>Portions</Text>
        <Stepper label="portions" min={1} max={limit} n={n} set={set} />
      </View>
      <Action
        disabled={n > limit}
        title={limit ? 'Add to pre-order · ' + money(n * dish.priceUZS) : 'Maximum 99 portions'}
        onPress={() => {
          change(dish.id, n);
          back();
        }}
      />
    </Page>
  );
}
