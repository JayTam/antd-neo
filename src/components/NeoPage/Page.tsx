import type { DefaultPostRes } from '../types';
import NeoBasePage from './components/BasePage';
import type { NeoPageProps } from './types';

function NeoPage<P, R, D = DefaultPostRes<R>>(props: NeoPageProps<P, R, D>) {
  return <NeoBasePage<P, R, D> pageType="page" backButton {...props} />;
}

export default NeoPage;
