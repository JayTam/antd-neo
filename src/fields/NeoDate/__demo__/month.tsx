/**
 * title: 月
 * description:
 */
import { NeoField } from 'antd-neo';

export default () => {
  return <NeoField valueType="date" fieldProps={{ picker: 'month' }} />;
};
