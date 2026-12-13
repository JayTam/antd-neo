import { Card } from 'antd';
import classNames from 'classnames';
import { isObject } from 'lodash-es';
import { useNeoPage } from '../../../NeoPage/contexts/page';
import type { NeoDescriptionsProps } from '../../types';
import './index.less';

function DescriptionsCardContainer<P, R, D>(props: NeoDescriptionsProps<P, R, D>) {
  const { noCard: _noCard, children, submitter, divider } = props;

  const { inPage } = useNeoPage();
  const noCard = inPage ? true : _noCard;

  const style =
    isObject(submitter) && submitter.type === 'fixed' ? { marginBottom: 120 } : undefined;

  if (noCard)
    return (
      <div
        className={classNames(
          divider ? 'neo-descriptions-divider' : undefined,
          divider === 'line' ? 'neo-descriptions-divider-line' : undefined,
        )}
      >
        {children}
      </div>
    );

  return (
    <Card style={style} bodyStyle={{ padding: 20 }}>
      {children}
    </Card>
  );
}

export default DescriptionsCardContainer;
