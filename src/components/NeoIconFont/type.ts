import type { IconFontProps } from '@ant-design/icons/lib/components/IconFont.js';

export interface NeoIconFontPropsType extends IconFontProps {
  currentRender?: React.ReactNode;
  compatibleType?: IconFontProps['type'];
}
