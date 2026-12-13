import type { NeoTitleProps } from 'antd-neo/components/NeoTitle/types';
import type { CSSProperties, ReactNode, Ref } from 'react';
import type { NeoFieldBasePropsWithGroup } from '../../components/NeoField/types';

type CollapseProps = NeoTitleProps & {
  id?: string;
  /** 容器背景类型 */
  containerType?: 'background' | 'line';
  /** 缩进内容 */
  indent?: boolean;
  /** 整体缩进，包含 label */
  indentAll?: boolean;
  /** 默认折叠 */
  defaultCollapsed?: boolean;
  forceRender?: boolean;
  /** 标题旁边的 tooltip 提示 */
  tooltip?: ReactNode;
  /** 关闭内容区域的 padding */
  noContentPadding?: boolean;
  /** 内容区域 className */
  contentClassName?: string;
  /** 内容区域 style */
  contentStyle?: CSSProperties;
};

export type NeoCollapseProps = NeoFieldBasePropsWithGroup<CollapseProps>;

export type NeoCollapseRef = Ref<HTMLDivElement>;
