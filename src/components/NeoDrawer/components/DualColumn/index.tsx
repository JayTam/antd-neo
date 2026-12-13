/**
 * Description:
 * 分栏抽屉Layout
 */
import { Spin } from 'antd';
import type { NeoDrawerProps } from '../../types';
import './index.less';

const DualColumn = (props: NeoDrawerProps) => {
  // 定义一个正则表达式来验证宽度值
  const validWidthRegex = /^(?:\d+(px)|\d+(\.\d+)?%)$/;

  const {
    children,
    dualColumnLoading = false,
    rightContentWidth = 375,
    rightContentRender,
    bottomContentRender,
    rightContentStyle,
    leftContentStyle,
    bottomContentStyle,
  } = props;

  // 宽度可以传递百分比 像素以及具体数值(转换成px)
  let width = '375px';
  if (!rightContentWidth) {
    return;
  } else if (typeof rightContentWidth === 'number') {
    width = `${rightContentWidth}px`;
  } else if (validWidthRegex.test(rightContentWidth)) {
    width = rightContentWidth;
  } else {
    console.error(`Invalid width value: ${width}. Expected a valid unit (px, %) or a number.`);
  }

  return (
    <Spin spinning={dualColumnLoading}>
      <div className="neo-dual-column-drawer-layout">
        <div className="neo-dual-column-drawer-left" style={{ ...leftContentStyle }}>
          {children}
        </div>
        {rightContentRender && (
          <div className="neo-dual-column-drawer-right" style={{ width, ...rightContentStyle }}>
            {rightContentRender}
          </div>
        )}
        {bottomContentRender && (
          <div style={{ ...bottomContentStyle }} className="neo-dual-column-drawer-bottom">
            {bottomContentRender}
          </div>
        )}
      </div>
    </Spin>
  );
};
export default DualColumn;
