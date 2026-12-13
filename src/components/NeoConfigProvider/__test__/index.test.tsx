import { NeoConfigProvider } from 'antd-neo';
import { asyncRenderPreset } from 'antd-neo/tests/utils';
import { screen } from '@testing-library/react';
import { defaultContextValue } from '../provider';

function Child() {
  const { storeNameSpace, resourceApiVersion } = NeoConfigProvider.useConfig();
  return (
    <>
      {storeNameSpace}
      {resourceApiVersion}
    </>
  );
}

describe('NeoConfigProvider', () => {
  test('props 传参正常', async () => {
    await asyncRenderPreset(
      <NeoConfigProvider storeNameSpace="testName">
        <Child />
      </NeoConfigProvider>,
    );

    expect(screen.getByText('testName')).toBeInTheDocument();
  });

  test('setConfig 函数正常', async () => {
    NeoConfigProvider.setConfig({ storeNameSpace: 'testName' });

    expect(defaultContextValue.storeNameSpace).toBe('testName');
  });

  test('props sentry', async () => {
    await asyncRenderPreset(
      <NeoConfigProvider
        sentryInfo={{
          devEnable: true,
          dsn: 'https://cdb10d63cc8445d08cffea9c38e55ef2@sentry.example.com/178',
        }}
      >
        <Child />
      </NeoConfigProvider>,
    );

    expect(window).toHaveProperty('__SENTRY__');
  });

  test('prefixCls / theme 写入 context', async () => {
    function ThemeChild() {
      const { prefixCls, theme } = NeoConfigProvider.useConfig();
      return (
        <>
          <span>{prefixCls}</span>
          <span data-testid="has-theme">{theme ? 'yes' : 'no'}</span>
        </>
      );
    }

    await asyncRenderPreset(
      <NeoConfigProvider prefixCls="neo">
        <ThemeChild />
      </NeoConfigProvider>,
    );

    expect(screen.getByText('neo')).toBeInTheDocument();
    expect(screen.getByTestId('has-theme')).toHaveTextContent('yes');
  });
});
