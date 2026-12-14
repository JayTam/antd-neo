import { NeoConfigProvider } from 'antd-neo';
import { asyncRenderPreset } from 'antd-neo/tests/utils';
import { screen } from '@testing-library/react';
import { defaultContextValue } from '../provider';

function Child() {
  const { storeNameSpace } = NeoConfigProvider.useConfig();
  return <>{storeNameSpace}</>;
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
