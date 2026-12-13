import type { ButtonProps, DropDownProps, PopconfirmProps } from 'antd';
import type { NeoActionButtonProps } from './Components/NeoActionButton/types';
import type { ReactNode } from 'react';

/** items 配置操作按钮 */
export type NeoActionsItemType = {
  key?: React.Key;
  label: React.ReactNode;
  onClick?: () => void;
  /** 禁用 */
  disabled?: boolean | NeoActionsItemDisabledType[];
  /** 隐藏 */
  hidden?: boolean;
  /** 嵌套配置 */
  items?: NeoActionsItemType[];
  tooltip?: NeoActionButtonProps['tooltip'];
  /** 二次确认提示 */
  confirmProps?: NeoActionsItemConfirmType;
} & Omit<NeoActionsItemDisabledType, 'disabled'> &
  Omit<ButtonProps, 'disabled'>;

export type NeoActionsItemConfirmType = Pick<
  PopconfirmProps,
  | 'title'
  | 'onConfirm'
  | 'onCancel'
  | 'okButtonProps'
  | 'okText'
  | 'cancelText'
  | 'cancelButtonProps'
  | 'placement'
  | 'showCancel'
  | 'zIndex'
> & { confirmTitle?: ReactNode };

export type NeoActionsItemDisabledType = {
  disabled: boolean;
} & Pick<NeoActionButtonProps, 'disabledTooltip' | 'content' | 'popover' | 'tooltipProps'>;

export type NeoActionsItems = NeoActionsItemType[];

/** 通过 items 或 children 两种情况设置的  */
export type NeoActionsRenderItem = NeoActionsItemType | React.ReactElement;

export type NeoActionsRenderItems = NeoActionsRenderItem[];

export interface NeoActionsProps {
  /**
   * @deprecated 使用 limit
   */
  lint?: number;
  /**
   * @deprecated 使用 items 用法
   */
  children?: React.ReactNode;
  /** 菜单显示几个按钮 其他放入 ...  传入-1 显示全部 */
  limit?: number;
  /** 间距 */
  size?: number;
  /**
   * @deprecated 使用 moreType=ellipsis 代替
   */
  ellipsis?: boolean;
  /** 配置 actions */
  items?: (NeoActionsItemType | boolean)[];
  /** 按钮的类型 */
  actionsType?: 'button' | 'link' | 'text';
  /** 更多按钮的样式 */
  moreType?: 'text' | 'ellipsis';
  /** 更多按钮的文案，不修改图标 */
  moreText?: string;
  /** 重写更多按钮，文案+图标 */
  moreRender?: ReactNode;
  /** 更多下拉菜单 */
  moreDropDownProps?: Omit<DropDownProps, 'menu'>;
  /** 当更多下拉菜单只有一项时，展开这一项不收起在更多按钮中 */
  expendMoreWhenSingle?: boolean;
}
