import { Page } from '../ui';
import { MenuList, ReviewBar } from '../food';
export default function Choose() {
  return (
    <Page narrow={false} title="Add dishes" footer={<ReviewBar choosing />}>
      <MenuList />
    </Page>
  );
}
