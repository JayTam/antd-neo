import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useNeoLayout } from '../context';
import type { NeoMenuProps } from '../types';

/* 折叠按钮 */
const Collapse = (props: Omit<NeoMenuProps, 'routes'>) => {
  const { collapsible } = props;
  const { collapsed, toggleCollapsed } = useNeoLayout();

  if (!collapsible) return;

  return (
    <div className="neo-expansion" onClick={toggleCollapsed}>
      {collapsed ? (
        <MenuUnfoldOutlined style={{ fontSize: 16 }} />
      ) : (
        <MenuFoldOutlined style={{ fontSize: 16 }} />
      )}
    </div>
  );
};

export default Collapse;
