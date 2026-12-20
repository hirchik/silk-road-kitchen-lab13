import { BasketProvider } from '../basket';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { Fraunces_500Medium } from '@expo-google-fonts/fraunces/500Medium';
import { c } from '../ui';

export default function Layout() {
  const [loaded, error] = useFonts({
    DM: DMSans_400Regular,
    Bold: DMSans_700Bold,
    Display: Fraunces_500Medium,
  });
  if (!loaded && !error) return null;
  return (
    <BasketProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.paper } }} />
    </BasketProvider>
  );
}
