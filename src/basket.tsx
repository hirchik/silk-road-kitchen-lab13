import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';
import { dishes } from './menu';
import {
  cancel,
  confirm,
  request,
  kitchenQueue,
  type Slot,
  type Booking,
  type Customer,
} from './reservations';

const key = 'silk-road-kitchen.visits.v1';
async function readVisits(): Promise<Booking[]> {
  const data = await AsyncStorage.getItem(key);
  if (!data) return [];
  const saved = JSON.parse(data);
  if (!Array.isArray(saved.bookings)) throw new Error('Missing bookings');
  return saved.bookings;
}
function useCart() {
  const [slot, setSlot] = useState<Slot>();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [storageError, setStorageError] = useState(false);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  async function reload() {
    try {
      setBookings(await readVisits());
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  useEffect(() => {
    void reload();
  }, []);
  const [portions, setPortions] = useState<Record<string, number>>({});
  const items = dishes
    .filter((d) => portions[d.id] > 0)
    .map((item) => ({ item, quantity: portions[item.id] }));
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  function change(id: string, amount: number) {
    setPortions((p) => ({ ...p, [id]: Math.max(0, Math.min(99, (p[id] || 0) + amount)) }));
  }
  // Write the ticket and its booking together so they cannot get out of sync.
  async function save(update: (current: Booking[]) => Booking[]) {
    if (lock.current) throw new Error('Please wait for the current change.');
    lock.current = true;
    setBusy(true);
    try {
      const current = await readVisits().catch(() => {
        throw new Error('Could not read saved bookings. Please retry.');
      });
      const bookings = update(current);
      await AsyncStorage.setItem(
        key,
        JSON.stringify({ bookings, kitchen: kitchenQueue(bookings) }),
      ).catch(() => {
        throw new Error('Could not save. Check your device storage and retry.');
      });
      setBookings(bookings);
      setStorageError(false);
      return bookings;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function reserve(customer: Customer) {
    if (!slot) throw new Error('Choose a table first.');
    const updated = await save((list) => [
      confirm(request(slot, customer, items, list, Date.now())),
      ...list,
    ]);
    setPortions({});
    setSlot(undefined);
    return updated[0].number;
  }
  async function cancelVisit(number: string) {
    await save((list) => cancel(list, number, Date.now()));
  }
  return {
    slot,
    setSlot,
    bookings,
    cancelVisit,
    items,
    count,
    portions,
    change,
    reserve,
    busy,
    reload,
    storageError,
    clear: () => setPortions({}),
  };
}
const Basket = createContext<ReturnType<typeof useCart> | null>(null);
export function BasketProvider({ children }: { children: ReactNode }) {
  const cart = useCart();
  return <Basket.Provider value={cart}>{children}</Basket.Provider>;
}
export function useBasket() {
  return useContext(Basket)!;
}
