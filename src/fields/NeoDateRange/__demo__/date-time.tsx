/**
 * title: 日-时间
 * description:
 */
import { NeoField } from 'antd-neo';

export default () => {
  return <NeoField valueType="dateRange" fieldProps={{ showTime: true }} />;
};
