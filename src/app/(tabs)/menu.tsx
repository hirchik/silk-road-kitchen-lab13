import { ScrollView, Text, View } from 'react-native';
import { s } from '../../ui';
import { MenuList, ReviewBar } from '../../food';

export default function Menu() {
  return (
    <>
      <ScrollView>
        <View style={[s.wrap, { paddingVertical: 24, gap: 20, paddingBottom: 40 }]}>
          <Text style={s.title}>Menu</Text>
          <MenuList />
        </View>
      </ScrollView>
      <ReviewBar />
    </>
  );
}
