import { NeoCopy } from 'antd-neo';
import { asyncRenderPreset } from 'antd-neo/tests/utils';
import { act, fireEvent, screen } from '@testing-library/react';

describe('NeoCopy', () => {
  test('渲染节点无法复制', async () => {
    await asyncRenderPreset(
      <NeoCopy>
        <button>copy text</button>
      </NeoCopy>,
    );

    await act(async () => {
      const el = screen.getByText('copy text');
      fireEvent.click(el);
    });

    expect(screen.queryByText('复制成功')).toBeNull();
  });

  test('默认提示：复制成功', async () => {
    await asyncRenderPreset(<NeoCopy>copy text</NeoCopy>);

    await act(async () => {
      const el = screen.getByText('copy text');
      fireEvent.click(el);
    });

    expect(screen.getByText('复制成功')).toBeInTheDocument();
  });

  test('copyable 类型复制', async () => {
    await asyncRenderPreset(
      <NeoCopy type="copyable" text="复制内容" ellipsis>
        copy text
      </NeoCopy>,
    );

    await act(async () => {
      const el = screen.getByRole('img', { name: 'copy' });
      fireEvent.click(el);
    });

    expect(screen.getByText('复制成功')).toBeInTheDocument();
  });

  test('copyable 类型连续点击两次按钮', async () => {
    await asyncRenderPreset(
      <NeoCopy type="copyable" text="复制内容" ellipsis>
        <div>copy text</div>
      </NeoCopy>,
    );

    await act(async () => {
      const el = screen.getByRole('img', { name: 'copy' });
      fireEvent.click(el);
      await new Promise((resolve) => {
        setTimeout(() => {
          fireEvent.click(el);
          resolve('');
        }, 1000);
      });
    });

    expect(screen.getByText('复制成功')).toBeInTheDocument();
  });
});
