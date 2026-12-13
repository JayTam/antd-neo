/**
 * title: 开发调试
 * description:
 * background: "#f0f3f4"
 * debug: true
 */

import { NeoPage } from 'antd-neo';

const mainRequest = () => {
  return new Promise((resolve) => {
    const res = {
      data: {
        name: 'ECS-instance-1667722950291',
        storage: 100,
        network: 1,
        ip: '192.186.1.1',
        createAt: new Date(),
        updateAt: new Date(),
        num: 3,
      },
    };
    setTimeout(() => resolve(res), 2000);
  });
};

const childRequest = () => {
  return new Promise((resolve) => {
    const res = {
      data: {
        name: 'ECS-instance-1667722950291',
        storage: 100,
        network: 1,
        ip: '192.186.1.1',
        createAt: new Date(),
        updateAt: new Date(),
        num: 3,
      },
    };
    setTimeout(() => resolve(res), 2000);
  });
};

export default () => {
  return (
    <>
      <NeoPage title="标题" request={mainRequest}>
        <NeoPage.SubPage title="子页面">{(data) => JSON.stringify(data)}</NeoPage.SubPage>
      </NeoPage>
    </>
  );
};
