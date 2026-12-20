import { Text } from 'react-native';
import { Page } from '../ui';
import { useBasket } from '../basket';
export default function Review(){const {items,slot}=useBasket();return <Page title="Pre-order"><Text>{slot?.date} {slot?.time}</Text>{items.map(({item,quantity})=><Text key={item.id}>{quantity} × {item.name}</Text>)}</Page>}
