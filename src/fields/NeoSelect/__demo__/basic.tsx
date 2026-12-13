/**
 * title: 基本使用
 * description:
 */
import { NeoField } from 'antd-neo';

const SELECT_ENUM = {
  1: '选项一',
  2: '选项二',
  3: '选项三',
};

export default () => {
  return (
    <NeoField valueType="select" valueEnum={SELECT_ENUM} fieldProps={{ style: { width: 200 } }} />
  );
};
