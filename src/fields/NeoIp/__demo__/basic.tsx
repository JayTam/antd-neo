/**
 * title: 基本使用
 * description:
 */
import { NeoField } from 'antd-neo';
import { useState } from 'react';

export default () => {
  const [state, setState] = useState<string>('192.168.0.1');

  return (
    <>
      <NeoField
        valueType="ip"
        fieldProps={{
          value: state,
          onChange: setState,
          style: { width: 300 },
        }}
      />
    </>
  );
};
