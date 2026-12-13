import type { NeoTableProps } from 'antd-neo';
import { Card } from 'antd';
import classNames from 'classnames';
import './index.less';

function NeoTableCardContainer<P, R, D>(props: NeoTableProps<P, R, D>) {
  const { noCard = false, children, divider, _fullscreenRef } = props;

  if (noCard)
    return (
      <div
        ref={_fullscreenRef}
        className={classNames(
          'neo-table',
          divider ? 'neo-table-divider' : undefined,
          divider === 'line' ? 'neo-table-divider-line' : undefined,
        )}
      >
        {children}
      </div>
    );

  return (
    <Card ref={_fullscreenRef} bodyStyle={{ padding: 20 }}>
      <div className="neo-table">{children}</div>
    </Card>
  );
}

export default NeoTableCardContainer;
