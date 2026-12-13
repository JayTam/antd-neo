import { Dropdown } from 'antd';
import cls from 'classnames';
import NeoActionButton from '../NeoActionButton';
import { DownOutlined, EllipsisOutlined } from '@ant-design/icons';
import type { NeoActionsDropdownProps } from './types';
import { renderItemsToMenuItems } from '../../utils';
import { useMemo } from 'react';
import { isNil } from 'lodash-es';
import { NeoActionsContext } from '../../contexts/action';

function NeoActionsDropdown(props: NeoActionsDropdownProps) {
  const {
    items = [],
    actionsType,
    moreType,
    size = 0,
    moreText,
    moreRender,
    moreDropDownProps,
  } = props;

  /** 下拉菜单的 items */
  const menuItems = useMemo(() => (isNil(items) ? [] : renderItemsToMenuItems(items)), [items]);

  // actionsType=button，moreType=ellipsis，按钮样式省略类型，更多和最后一个按钮需要靠近
  if (moreType == 'ellipsis' && actionsType === 'button') {
    return (
      <Dropdown
        menu={{ rootClassName: 'neo-actions-dropdown-menu', items: menuItems }}
        placement="bottomRight"
        // 保留原 NeoDropdown 合并的 neo-dropdown-overlay，供滚动/内边距样式选择器命中
        overlayClassName="neo-dropdown-overlay"
      >
        <NeoActionButton
          actionsType={actionsType}
          className="neo-action-button-ellipsis"
          style={{ marginLeft: -(Math.abs(size) + 1) }}
        >
          <EllipsisOutlined style={{ marginLeft: 0 }} />
        </NeoActionButton>
      </Dropdown>
    );
  }

  function triggerRender() {
    if (moreRender) return moreRender;

    if (moreType == 'ellipsis') {
      return <EllipsisOutlined style={{ marginLeft: 0 }} />;
    }

    return (
      <>
        <span>{moreText}</span>
        <DownOutlined />
      </>
    );
  }

  return (
    <NeoActionsContext.Provider value={{ inMenu: true }}>
      <Dropdown
        placement="bottom"
        {...moreDropDownProps}
        overlayClassName={cls(
          'neo-dropdown-overlay',
          'neo-actions-dropdown-overlay',
          moreDropDownProps?.overlayClassName,
        )}
        menu={{ rootClassName: 'neo-actions-menu-root', items: menuItems }}
      >
        <NeoActionButton actionsType={actionsType}>{triggerRender()}</NeoActionButton>
      </Dropdown>
    </NeoActionsContext.Provider>
  );
}

export default NeoActionsDropdown;
