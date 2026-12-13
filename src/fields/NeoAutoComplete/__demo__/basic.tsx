/**
 * title: 基本使用
 * description:
 */
import { NeoField } from 'antd-neo';

export default () => {
  const OPTION_ENUM = ['选项一', '选项二'];

  return (
    <NeoField
      valueType="autoComplete"
      fieldProps={{ style: { width: '100%' } }}
      valueEnum={OPTION_ENUM}
    />
  );
};
