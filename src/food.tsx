import { Image, ScrollView, Text, View } from 'react-native';
import { useState } from 'react';
import { Minus, Plus, ShoppingBag, ArrowRight, Clock3 } from 'lucide-react-native';
import { router } from 'expo-router';
import { c, s, Action, Tap, useWide, back } from './ui';
import { dishes, money, type MenuItem } from './menu';
import { useBasket } from './basket';

export const photos: Record<string, number> = {
  plov: require('../assets/plov.jpg'),
  achichuk: require('../assets/achichuk.jpg'),
  shashlik: require('../assets/shashlik.jpg'),
  manti: require('../assets/manti.jpg'),
  lagman: require('../assets/lagman.jpg'),
  radish: require('../assets/radish.jpg'),
  samsa: require('../assets/samsa.jpg'),
  baklava: require('../assets/baklava.jpg'),
  tea: require('../assets/tea.jpg'),
};

export function Stepper({
  label,
  n,
  set,
  min = 0,
  max = 99,
}: {
  label: string;
  n: number;
  set: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View
      style={[s.row, { backgroundColor: c.mint, borderRadius: 24, gap: 0, alignSelf: 'center' }]}
    >
      <Tap
        style={[s.round, { backgroundColor: 'transparent', borderWidth: 0 }]}
        label={'Decrease ' + label}
        disabled={n <= min}
        onPress={() => set(n - 1)}
      >
        <Minus color={c.teal} size={19} />
      </Tap>
      <Text style={[s.bold, { minWidth: 26, textAlign: 'center' }]}>{n}</Text>
      <Tap
        style={[s.round, { backgroundColor: 'transparent', borderWidth: 0 }]}
        label={'Increase ' + label}
        disabled={n >= max}
        onPress={() => set(n + 1)}
      >
        <Plus color={c.teal} size={19} />
      </Tap>
    </View>
  );
}
export function Bag() {
  const { count } = useBasket(),
    wide = useWide();
  return (
    <Tap
      label="Pre-order"
      onPress={() => router.push('/review')}
      style={[
        s.row,
        {
          paddingHorizontal: wide ? 17 : 12,
          minHeight: 46,
          borderRadius: 24,
          backgroundColor: c.mint,
          gap: 6,
        },
      ]}
    >
      <ShoppingBag color={c.teal} size={21} />
      {wide && <Text style={s.link}>Pre-order</Text>}
      {count > 0 && (
        <Text
          style={[
            s.bold,
            {
              color: 'white',
              backgroundColor: c.teal,
              borderRadius: 15,
              paddingHorizontal: 6,
              fontSize: 14,
            },
          ]}
        >
          {count}
        </Text>
      )}
    </Tap>
  );
}
function Card({ dish }: { dish: MenuItem }) {
  const { change, portions } = useBasket(),
    wide = useWide();
  const n = portions[dish.id] || 0;
  return (
    <View style={{ width: wide ? '23.45%' : '48%', gap: 9 }}>
      <Tap
        label={dish.name}
        onPress={() => router.push({ pathname: '/dish', params: { id: dish.id } })}
        style={{ gap: 8 }}
      >
        <View style={{ width: '100%', aspectRatio: wide ? 1.45 : 1.22 }}>
          <Image
            source={photos[dish.id]}
            style={{ borderRadius: 18, width: '100%', height: '100%' }}
          />
        </View>
        <Text style={[s.bold, { fontSize: wide ? 20 : 17, letterSpacing: -0.4 }]}>{dish.name}</Text>
        <View style={[s.between, { flexWrap: 'wrap', gap: 2 }]}>
          <Text style={[s.link, { fontSize: wide ? 17 : 15 }]}>{money(dish.priceUZS)}</Text>
          {wide && (
            <View style={[s.row, { gap: 4 }]}>
              <Clock3 size={15} color={c.muted} />
              <Text style={s.muted}>{dish.prepMinutes} min</Text>
            </View>
          )}
        </View>
      </Tap>
      <View style={{ position: 'absolute', right: 8, top: 8 }}>
        {n ? (
          <Stepper label={dish.name} n={n} set={(v) => change(dish.id, v - n)} />
        ) : (
          <Tap
            label={'Add ' + dish.name}
            onPress={() => change(dish.id, 1)}
            style={[s.round, { borderWidth: 0, backgroundColor: '#FFFEFB' }]}
          >
            <Plus size={23} color={c.teal} />
          </Tap>
        )}
      </View>
    </View>
  );
}
function Cards({ items }: { items: MenuItem[] }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        columnGap: useWide() ? '2%' : '4%',
        rowGap: 24,
      }}
    >
      {items.map((d) => (
        <Card key={d.id} dish={d} />
      ))}
    </View>
  );
}
export function Picks() {
  const wide = useWide();
  return (
    <View style={{ marginTop: wide ? 30 : 18, gap: 12 }}>
      <View style={s.between}>
        <Text style={wide ? s.title : s.h2}>Chef’s picks</Text>
        <Tap
          label="Full menu"
          style={[s.row, { minHeight: 44, gap: 6 }]}
          onPress={() => router.navigate('/menu')}
        >
          <Text style={s.link}>Full menu</Text>
          <ArrowRight size={18} color={c.teal} />
        </Tap>
      </View>
      <Cards items={dishes.slice(0, 4)} />
    </View>
  );
}
export function MenuList() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Mains', 'Salads', 'Starters', 'Desserts', 'Drinks'];
  const items =
    filter === 'All'
      ? categories.slice(1).flatMap((cat) => dishes.filter((d) => d.category === cat))
      : dishes.filter((d) => d.category === filter);
  return (
    <View style={{ gap: 20 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        contentContainerStyle={{ gap: 8 }}
      >
        {categories.map((cat) => (
          <Tap
            key={cat}
            selected={cat === filter}
            label={cat}
            onPress={() => setFilter(cat)}
            style={{
              minHeight: 46,
              justifyContent: 'center',
              paddingHorizontal: 19,
              borderRadius: 24,
              borderWidth: 1,
              borderColor: cat === filter ? c.teal : c.line,
              backgroundColor: cat === filter ? c.teal : 'white',
            }}
          >
            <Text style={[s.bold, { color: cat === filter ? 'white' : c.ink }]}>{cat}</Text>
          </Tap>
        ))}
      </ScrollView>
      <Cards items={items} />
    </View>
  );
}
export function ReviewBar({ choosing = false }: { choosing?: boolean }) {
  const { count } = useBasket();
  if (!count) return null;
  return (
    <View style={[s.wrap, { maxWidth: 650, paddingVertical: 9 }]}>
      <Action
        title="Review pre-order"
        Icon={ShoppingBag}
        onPress={() => (choosing ? back() : router.push('/review'))}
      />
    </View>
  );
}
