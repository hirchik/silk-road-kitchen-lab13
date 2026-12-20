export type MenuItem = {
  id: string;
  name: string;
  category: string;
  priceUZS: number;
  prepMinutes: number;
  description: string;
};
export const dishes: MenuItem[] = [
  {
    id: 'plov',
    name: 'Tashkent plov',
    category: 'Mains',
    priceUZS: 65000,
    prepMinutes: 60,
    description:
      'Long-grain rice cooked with tender lamb, golden carrots, chickpeas and cumin, topped with quail eggs.',
  },
  {
    id: 'achichuk',
    name: 'Achichuk salad',
    category: 'Salads',
    priceUZS: 25000,
    prepMinutes: 10,
    description:
      'Thin slices of ripe tomato, red onion and fresh herbs. A bright companion to a plate of plov.',
  },
  {
    id: 'shashlik',
    name: 'Lamb shashlik',
    category: 'Mains',
    priceUZS: 58000,
    prepMinutes: 25,
    description: 'Lamb grilled over hot coals, served with thinly sliced onions and fresh herbs.',
  },
  {
    id: 'manti',
    name: 'Manti',
    category: 'Mains',
    priceUZS: 48000,
    prepMinutes: 40,
    description:
      'Four hand-folded dumplings filled with beef and onion, steamed and served with sour cream.',
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Mains',
    priceUZS: 53000,
    prepMinutes: 30,
    description: 'Hand-pulled noodles with beef, peppers and vegetables in a rich tomato broth.',
  },
  {
    id: 'radish',
    name: 'Radish salad',
    category: 'Salads',
    priceUZS: 28000,
    prepMinutes: 10,
    description: 'Crisp radishes and cucumber with yogurt, fresh dill and a pinch of salt.',
  },
  {
    id: 'samsa',
    name: 'Beef samsa',
    category: 'Starters',
    priceUZS: 24000,
    prepMinutes: 35,
    description: 'Two flaky, sesame-topped pastries filled with chopped beef and sweet onions.',
  },
  {
    id: 'baklava',
    name: 'Baklava',
    category: 'Desserts',
    priceUZS: 32000,
    prepMinutes: 5,
    description: 'Fine layers of pastry with walnuts, honey syrup and crushed pistachios.',
  },
  {
    id: 'tea',
    name: 'Green tea',
    category: 'Drinks',
    priceUZS: 18000,
    prepMinutes: 5,
    description: 'A pot of fragrant loose-leaf green tea to share at the table.',
  },
];
export function money(value: number) {
  return value.toLocaleString('en-US') + ' UZS';
}
