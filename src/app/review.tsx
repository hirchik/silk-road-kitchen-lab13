import { Text } from 'react-native';
import { Page } from '../ui';
import { useBasket } from '../basket';
export default function Review(){const {items}=useBasket();return <Page title="Pre-order">{items.map(({item,quantity})=><Text key={item.id}>{quantity} × {item.name}</Text>)}</Page>}
