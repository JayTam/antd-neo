import NeoBasePage from './components/BasePage';

import type { DefaultPostRes } from '../types';
import type { NeoPageProps } from './types';

const NeoSubPage = <P, R, D = DefaultPostRes<R>>(props: NeoPageProps<P, R, D>) => {
  const { titleType = 'gradient', ...restProps } = props;

  return (
    <NeoBasePage
      pageType="subPage"
      backButton={false}
      noCard={true}
      titleType={titleType}
      {...restProps}
    />
  );
};

export default NeoSubPage;
