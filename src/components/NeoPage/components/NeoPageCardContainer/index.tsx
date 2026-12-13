import { Card } from 'antd';
import classNames from 'classnames';
import type { ReactNode } from 'react';
import type { NeoBasePageProps } from '../../types';
import './index.less';

function NeoPageCardContainer<P, R, D>(
  props: Omit<NeoBasePageProps<P, R, D>, 'children'> & { children?: ReactNode },
) {
  const { noCard = false, pageType = 'page', divider, children } = props;

  const isMainPage = pageType === 'page';

  if (noCard)
    return (
      <div
        className={classNames(
          !isMainPage && divider ? 'neo-sub-page-divider' : undefined,
          !isMainPage && divider === 'line' ? 'neo-sub-page-divider-line' : undefined,
        )}
      >
        {children}
      </div>
    );

  return <Card bodyStyle={{ padding: 20 }}>{children}</Card>;
}

export default NeoPageCardContainer;
