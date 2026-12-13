/**
 * title: 异步开关
 * description:
 */
import { NeoField } from 'antd-neo';

const requestSwitch = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ code: 200, data: true });
    }, 500);
  });
};

export default () => {
  return (
    <NeoField
      valueType="switch"
      fieldProps={{
        request: requestSwitch,
        defaultValue: false,
        popconfirmProps: {
          title: '确认改变状态吗？',
        },
      }}
    />
  );
};
