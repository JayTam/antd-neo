/**
 * title: 月
 * description:
 */
import { NeoField } from 'antd-neo';

export default () => {
  return <NeoField valueType="dateRange" fieldProps={{ picker: 'month' }} />;
};
