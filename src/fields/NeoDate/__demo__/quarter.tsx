/**
 * title: 季度
 * description:
 */
import { NeoField } from 'antd-neo';

export default () => {
  return <NeoField valueType="date" fieldProps={{ picker: 'quarter' }} />;
};
