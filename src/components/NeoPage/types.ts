import type { NeoActionsProps, NeoFormColumnType } from 'antd-neo';
import type { TabPaneProps, TabsProps } from 'antd';
import type { CSSProperties, ReactNode } from 'react';
import type { NeoTableToolbarType } from '../NeoTable/types';
import type { ComponentRequestProps } from '../types';

export type NeoPageTabItemType = Omit<TabPaneProps, 'tab' | 'children'> & {
  key: string;
  label: React.ReactNode;
  /** 链接跳转 */
  link?: string;
  /** 自定义跳转 */
  onLink?: () => void;
  children?: React.ReactNode | ((pageData?: Record<string, any>) => React.ReactNode);
};

export type NeoPageTabItemsProps = NeoPageTabItemType[];

export type NeoPageActionType = {
  reload: (params?: Record<string, any>) => void;
};

export type ExtraType = React.ReactNode | NeoActionsProps;

export type ExtraActionsProps = Omit<NeoActionsProps, 'children'>;

export type NeoPageTabsProps = Omit<TabsProps, 'items'> & {
  tabKeyName?: string;
  syncTabKeyToUrl?: boolean;
  syncKeysOnChange?: string[];
};

/**
 * NeoPage 和 NeoSubPage 公用的 props
 * @param D pageData的数据类型
 * @param P params请求参数的类型
 * @param R request 请求返回的数据类型
 */
export type NeoBasePageProps<P = object, R = object, D = object> = ComponentRequestProps<
  P,
  R,
  D
> & {
  /** 无Card组件包裹 */
  noCard?: boolean;
  /** page 类型 */
  pageType?: 'page' | 'subPage';
  /** 加载状态 */
  loading?: boolean;
  /** 标题 */
  title?: React.ReactNode | ((pageData?: D) => React.ReactNode);
  /** 标题类型 */
  titleType?: 'common' | 'gradient' | 'flag' | 'block';
  /** 标题状态，自定义渲染的方式 */
  titleStatus?: React.ReactNode | ((pageData?: D) => React.ReactNode);
  /** 标题状态，column 方式配置 */
  titleStatusColumn?: NeoFormColumnType<D>;
  /** 标题右侧自定义区域，可通过 NeoActions 方式配置 */
  extra?: ExtraType | ((pageData?: D) => ExtraType);
  /** 数据源 */
  dataSource?: D;
  /** 动态选项卡 */
  tabs?: NeoPageTabItemsProps | ((data?: D) => NeoPageTabItemsProps);
  /** 动态选项配置 */
  tabsProps?: NeoPageTabsProps;
  /** 自定义子节点内容 */
  children?: ((data: D) => React.ReactNode) | React.ReactNode;
  /** 返回按钮 */
  backButton?: boolean;
  backTooltipProps?: NeoTableToolbarType;
  headStyle?: CSSProperties;
  /** 头部className */
  headClassName?: string;
  /** 点击返回按钮的事件 */
  onBack?: () => void | boolean;
  /** 展示刷新按钮 */
  refreshButton?: boolean;
  /** 分割线 */
  divider?: boolean | 'line';
  actionRef?: React.Ref<NeoPageActionType>;
  /** 显示空状态 */
  empty?: boolean | ReactNode;
};

export type NeoPageProps<D = object, P = object, R = object> = Omit<
  NeoBasePageProps<D, P, R>,
  'pageType'
>;

export type NeoPageRequestContextType = { refresh: () => void };

export type NeoPageContextType = {
  inPage: boolean;
  refresh: () => void;
};
